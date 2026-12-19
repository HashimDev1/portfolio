import { useEffect, useRef, useState } from "react";
import {
  Download,
  ExternalLink,
  FileText,
  Loader2,
  Printer,
  ZoomIn,
  ZoomOut,
} from "lucide-react";

const MIN_ZOOM = 0.75;
const MAX_ZOOM = 3;
const MAX_CANVAS_DIM = 4096;
const MAX_CANVAS_PIXELS = 16_000_000;

function getNextZoom(current, direction) {
  const step =
    direction > 0 ? (current >= 2 ? 0.5 : 0.25) : current > 2 ? 0.5 : 0.25;
  const next = Number((current + direction * step).toFixed(2));
  return Math.max(MIN_ZOOM, Math.min(MAX_ZOOM, next));
}

function isSafeLinkUrl(rawUrl) {
  if (!rawUrl || typeof rawUrl !== "string") return false;
  try {
    const parsed = new URL(rawUrl);
    return (
      parsed.protocol === "https:" ||
      parsed.protocol === "http:" ||
      parsed.protocol === "mailto:"
    );
  } catch {
    return false;
  }
}

let pdfjsLoaderPromise = null;

async function loadPdfJs() {
  if (!pdfjsLoaderPromise) {
    pdfjsLoaderPromise = Promise.all([
      import("pdfjs-dist"),
      import("pdfjs-dist/build/pdf.worker.min.mjs?url"),
    ]).then(([pdfjs, workerModule]) => {
      const workerSrc = workerModule.default || workerModule;
      pdfjs.GlobalWorkerOptions.workerSrc = workerSrc;
      return pdfjs;
    });
  }
  return pdfjsLoaderPromise;
}

function PdfDocumentPage({ pdfDoc, pdfjs, pageNumber, containerWidth, zoom }) {
  const canvasRef = useRef(null);
  const textLayerRef = useRef(null);
  const [rendered, setRendered] = useState(false);
  const [links, setLinks] = useState([]);
  const [pageSize, setPageSize] = useState({
    width: Math.max(220, containerWidth),
    height: Math.round(Math.max(220, containerWidth) * 1.414),
    scale: 1,
  });

  useEffect(() => {
    let cancelled = false;
    let renderTask = null;
    let textLayerInstance = null;

    async function renderPage() {
      const canvas = canvasRef.current;
      const textLayerEl = textLayerRef.current;
      if (!canvas || !pdfDoc || containerWidth <= 0) return;

      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const targetCssWidth = Math.max(220, containerWidth * zoom);
        const cssScale = targetCssWidth / baseViewport.width;
        const cssViewport = page.getViewport({ scale: cssScale });
        const displayWidth = Math.round(cssViewport.width);
        const displayHeight = Math.round(cssViewport.height);

        // Supersample at 2x–3x CSS pixels (higher floor on mobile for pinch-zoom clarity)
        const dpr = window.devicePixelRatio || 1;
        const sharpMultiplier = Math.max(Math.min(dpr, 3), 2);
        const isMobile = window.innerWidth < 640;
        const minBitmapWidth = isMobile ? 1200 : 0;
        let pixelScale = Math.max(
          cssScale * sharpMultiplier,
          minBitmapWidth / baseViewport.width
        );

        const maxDim = Math.max(baseViewport.width, baseViewport.height);
        if (maxDim * pixelScale > MAX_CANVAS_DIM) {
          pixelScale = MAX_CANVAS_DIM / maxDim;
        }
        const totalPixels =
          baseViewport.width * pixelScale * (baseViewport.height * pixelScale);
        if (totalPixels > MAX_CANVAS_PIXELS) {
          pixelScale *= Math.sqrt(MAX_CANVAS_PIXELS / totalPixels);
        }

        const bitmapViewport = page.getViewport({ scale: pixelScale });

        canvas.width = Math.ceil(bitmapViewport.width);
        canvas.height = Math.ceil(bitmapViewport.height);
        canvas.style.width = `${displayWidth}px`;
        canvas.style.height = `${displayHeight}px`;

        const context = canvas.getContext("2d", { alpha: false });
        if (!context) return;

        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);

        renderTask = page.render({
          canvasContext: context,
          viewport: bitmapViewport,
          background: "#ffffff",
        });

        await renderTask.promise;
        if (cancelled) return;

        setPageSize({
          width: displayWidth,
          height: displayHeight,
          scale: cssScale,
        });
        setRendered(true);

        // Populate selectable text layer aligned 1:1 with the rendered PDF canvas
        if (textLayerEl && pdfjs?.TextLayer) {
          try {
            const textContent = await page.getTextContent();
            if (cancelled) return;

            textLayerEl.innerHTML = "";
            textLayerEl.style.setProperty("--total-scale-factor", `${cssScale}`);

            textLayerInstance = new pdfjs.TextLayer({
              textContentSource: textContent,
              container: textLayerEl,
              viewport: cssViewport,
            });
            await textLayerInstance.render();
          } catch {
            // Text layer is progressive enhancement; keep canvas visible if it fails
          }
        }

        // Map real embedded PDF link annotations to clickable HTML anchors
        try {
          const annotations = await page.getAnnotations({ intent: "display" });
          if (cancelled) return;

          const [a, b, c, d, e, f] = cssViewport.transform;
          const projectPoint = (px, py) => [
            a * px + c * py + e,
            b * px + d * py + f,
          ];

          const mappedLinks = annotations
            .filter((item) => item.subtype === "Link" && isSafeLinkUrl(item.url))
            .map((item, idx) => {
              const [rx1, ry1, rx2, ry2] = item.rect;
              const [vx1, vy1] = projectPoint(rx1, ry1);
              const [vx2, vy2] = projectPoint(rx2, ry2);
              const left = Math.min(vx1, vx2);
              const top = Math.min(vy1, vy2);
              const width = Math.abs(vx2 - vx1);
              const height = Math.abs(vy2 - vy1);
              return {
                id: `${pageNumber}-${idx}`,
                url: item.url,
                left,
                top,
                width,
                height,
              };
            });

          setLinks(mappedLinks);
        } catch {
          // Ignore link annotation extraction errors
        }
      } catch (err) {
        if (err?.name !== "RenderingCancelledException") {
          console.error(`Failed to render PDF page ${pageNumber}:`, err);
        }
      }
    }

    renderPage();

    return () => {
      cancelled = true;
      if (renderTask) {
        try {
          renderTask.cancel();
        } catch {
          // ignore cancel error
        }
      }
      if (textLayerInstance?.cancel) {
        try {
          textLayerInstance.cancel();
        } catch {
          // ignore cancel error
        }
      }
    };
  }, [pdfDoc, pdfjs, pageNumber, containerWidth, zoom]);

  return (
    <div
      className="pdf-sheet relative mx-auto overflow-hidden rounded-[6px] bg-white"
      style={{
        width: `${pageSize.width}px`,
        height: `${pageSize.height}px`,
        maxWidth: zoom <= 1 ? "100%" : "none",
      }}
    >
      {!rendered && (
        <div className="absolute inset-0 flex items-center justify-center bg-white text-neutral-500">
          <Loader2 size={20} className="animate-spin" />
        </div>
      )}

      <canvas
        ref={canvasRef}
        aria-label={`Page ${pageNumber}`}
        className={`block max-w-full ${rendered ? "opacity-100" : "opacity-0"}`}
      />

      {/* Selectable, copyable real PDF text */}
      <div
        ref={textLayerRef}
        className="pdf-text-layer"
        style={{ "--total-scale-factor": pageSize.scale }}
      />

      {/* Clickable embedded PDF hyperlinks */}
      {links.map((link) => {
        const isMail = link.url.startsWith("mailto:");
        return (
          <a
            key={link.id}
            href={link.url}
            target={isMail ? undefined : "_blank"}
            rel={isMail ? undefined : "noopener noreferrer"}
            aria-label={isMail ? `Email ${link.url.replace("mailto:", "")}` : `Open ${link.url}`}
            title={link.url.replace(/^mailto:/, "")}
            className="pdf-link-overlay"
            style={{
              left: `${link.left}px`,
              top: `${link.top}px`,
              width: `${link.width}px`,
              height: `${link.height}px`,
            }}
          />
        );
      })}
    </div>
  );
}

/**
 * Custom studio PDF document viewer built on PDF.js:
 * - Zero ugly browser dark chrome or empty thumbnail sidebar
 * - Identical Light & Dark theme-matched toolbar across all devices
 * - Real selectable/copyable text layer + clickable embedded links
 * - Crisp HiDPI rendering on desktop and mobile with smooth zoom, print & download
 */
export default function PdfResourceViewer({
  url,
  fileName = "document.pdf",
  title = "Document Preview",
  missingTitle = "PDF not available yet",
  missingDescription = "This document will be available here shortly.",
  compact = false,
  maxPageWidth = 820,
}) {
  const [checkResult, setCheckResult] = useState({
    url: null,
    status: "missing",
  });
  const [pdfState, setPdfState] = useState({
    url: null,
    doc: null,
    pdfjs: null,
    numPages: 0,
    error: false,
  });
  const [zoom, setZoom] = useState(1);
  const [containerWidth, setContainerWidth] = useState(0);
  const cardRef = useRef(null);
  const viewerRef = useRef(null);

  // 1. Verify resource exists and is actually a PDF (avoids SPA HTML fallback).
  useEffect(() => {
    if (!url) return undefined;
    let cancelled = false;

    async function verifyPdf() {
      try {
        const res = await fetch(url, { method: "HEAD" });
        const contentType = (res.headers.get("content-type") || "").toLowerCase();
        const isPdf = res.ok && contentType.includes("pdf");
        if (!cancelled) {
          setCheckResult({ url, status: isPdf ? "ready" : "missing" });
        }
      } catch {
        if (!cancelled) {
          setCheckResult({ url, status: "missing" });
        }
      }
    }

    verifyPdf();
    return () => {
      cancelled = true;
    };
  }, [url]);

  const status = !url
    ? "missing"
    : checkResult.url === url
    ? checkResult.status
    : "loading";

  // 2. Measure the outer card width (avoids ResizeObserver loops).
  useEffect(() => {
    if (status !== "ready") return undefined;
    const card = cardRef.current;
    const node = viewerRef.current;
    if (!card || !node) return undefined;

    const updateWidth = () => {
      const cardRect = card.getBoundingClientRect();
      const cardStyle = window.getComputedStyle(card);
      const borderX =
        parseFloat(cardStyle.borderLeftWidth || "0") +
        parseFloat(cardStyle.borderRightWidth || "0");
      const nodeStyle = window.getComputedStyle(node);
      const padX =
        parseFloat(nodeStyle.paddingLeft || "0") +
        parseFloat(nodeStyle.paddingRight || "0");

      const inner = Math.floor(cardRect.width - borderX - padX - 4);
      const nextWidth = Math.max(0, Math.min(inner, maxPageWidth));
      setContainerWidth((prev) =>
        prev === 0 || Math.abs(nextWidth - prev) >= 4 ? nextWidth : prev
      );
    };

    updateWidth();

    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateWidth);
      ro.observe(card);
    }
    window.addEventListener("resize", updateWidth);

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", updateWidth);
    };
  }, [status, maxPageWidth]);

  // 3. Load PDF via PDF.js for unified studio rendering everywhere.
  useEffect(() => {
    if (status !== "ready" || !url) return undefined;
    let cancelled = false;
    let loadingTask = null;
    let loadedDoc = null;

    async function openPdf() {
      try {
        const pdfjs = await loadPdfJs();
        if (cancelled) return;

        loadingTask = pdfjs.getDocument({ url });
        const doc = await loadingTask.promise;
        if (cancelled) {
          await doc.destroy();
          return;
        }
        loadedDoc = doc;
        setPdfState({
          url,
          doc,
          pdfjs,
          numPages: doc.numPages,
          error: false,
        });
      } catch (err) {
        console.error("PDF.js failed to load document:", err);
        if (!cancelled) {
          setPdfState({
            url,
            doc: null,
            pdfjs: null,
            numPages: 0,
            error: true,
          });
        }
      }
    }

    openPdf();

    return () => {
      cancelled = true;
      if (loadingTask) {
        try {
          loadingTask.destroy();
        } catch {
          // ignore cleanup errors
        }
      }
      if (loadedDoc) {
        try {
          loadedDoc.destroy();
        } catch {
          // ignore cleanup errors
        }
      }
    };
  }, [status, url]);

  const handlePrint = () => {
    if (!url) return;
    const frame = document.createElement("iframe");
    frame.style.position = "fixed";
    frame.style.right = "0";
    frame.style.bottom = "0";
    frame.style.width = "0";
    frame.style.height = "0";
    frame.style.border = "0";
    frame.src = url;
    frame.onload = () => {
      try {
        frame.contentWindow?.focus();
        frame.contentWindow?.print();
      } catch {
        window.open(url, "_blank", "noopener,noreferrer");
      }
      setTimeout(() => frame.remove(), 2000);
    };
    document.body.appendChild(frame);
  };

  const isDocReady = pdfState.url === url && pdfState.doc && !pdfState.error;
  const isDocError = pdfState.url === url && pdfState.error;
  const isDocLoading = status === "ready" && !isDocReady && !isDocError;

  if (status === "loading") {
    return (
      <div className="studio-card flex flex-col items-center justify-center gap-3 p-10 text-center">
        <Loader2 size={22} className="animate-spin text-[var(--accent)]" />
        <p className="text-sm text-[var(--text-secondary)]">
          Loading document…
        </p>
      </div>
    );
  }

  if (status === "missing") {
    return (
      <div className="studio-card flex flex-col items-center justify-center gap-4 p-8 sm:p-10 text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent)]">
          <FileText size={22} />
        </span>
        <div className="max-w-lg space-y-2">
          <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            {missingTitle}
          </h3>
          <p className="text-sm leading-6 text-[var(--text-secondary)]">
            {missingDescription}
          </p>
        </div>
      </div>
    );
  }

  const pages = isDocReady
    ? Array.from({ length: pdfState.numPages }, (_, i) => i + 1)
    : [];

  return (
    <div
      ref={cardRef}
      className="studio-card w-full min-w-0 max-w-full overflow-hidden"
    >
      {/* Single unified, theme-matched studio toolbar */}
      <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-5 sm:py-3">
        <div className="flex min-w-0 items-center justify-between gap-2 sm:justify-start">
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent)]">
              <FileText size={14} />
            </span>
            <span className="truncate text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
              {title}
            </span>
          </div>
          {isDocReady && (
            <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 py-0.5 font-mono text-[10px] sm:text-[11px] font-medium text-[var(--text-secondary)]">
              {pdfState.numPages} {pdfState.numPages === 1 ? "pg" : "pgs"}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-1.5 sm:justify-end sm:gap-2">
          {isDocReady && (
            <div className="inline-flex shrink-0 items-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
              <button
                type="button"
                onClick={() => setZoom((z) => getNextZoom(z, -1))}
                disabled={zoom <= MIN_ZOOM}
                aria-label="Zoom out"
                className="inline-flex h-8 w-7 sm:h-9 sm:w-8 items-center justify-center rounded-l-[8px] text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] disabled:opacity-35"
              >
                <ZoomOut size={13} />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                title="Reset zoom to 100%"
                aria-label="Reset zoom to 100%"
                className="min-w-[42px] sm:min-w-[48px] px-1 font-mono text-[11px] sm:text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => getNextZoom(z, 1))}
                disabled={zoom >= MAX_ZOOM}
                aria-label="Zoom in"
                className="inline-flex h-8 w-7 sm:h-9 sm:w-8 items-center justify-center rounded-r-[8px] text-[var(--text-primary)] transition-colors hover:bg-[var(--surface-hover)] disabled:opacity-35"
              >
                <ZoomIn size={13} />
              </button>
            </div>
          )}

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={handlePrint}
              aria-label="Print PDF"
              title="Print PDF"
              className="hidden sm:inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Printer size={14} />
            </button>

            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 sm:h-9 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 sm:px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <ExternalLink size={13} />
              <span className={compact ? "" : "sm:hidden"}>Open</span>
              {!compact && <span className="hidden sm:inline">Open PDF</span>}
            </a>

            <a
              href={url}
              download={fileName}
              className="inline-flex h-8 sm:h-9 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-[8px] bg-[var(--text-primary)] px-2.5 sm:px-3.5 text-xs font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90"
            >
              <Download size={13} />
              <span className={compact ? "" : "sm:hidden"}>Download</span>
              {!compact && <span className="hidden sm:inline">Download PDF</span>}
            </a>
          </div>
        </div>
      </div>

      {/* Elevated studio paper stage */}
      <div
        ref={viewerRef}
        className={`pdf-stage p-3 sm:p-8 overflow-x-auto ${
          compact ? "max-h-[560px] overflow-y-auto" : ""
        }`}
      >
        {isDocLoading && (
          <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
            <Loader2 size={22} className="animate-spin text-[var(--accent)]" />
            <p className="text-sm text-[var(--text-secondary)]">
              Preparing document…
            </p>
          </div>
        )}

        {isDocReady && containerWidth > 0 && (
          <div className="flex flex-col items-center gap-6">
            {pages.map((pageNumber) => (
              <PdfDocumentPage
                key={`${url}-p${pageNumber}`}
                pdfDoc={pdfState.doc}
                pdfjs={pdfState.pdfjs}
                pageNumber={pageNumber}
                containerWidth={containerWidth}
                zoom={zoom}
              />
            ))}
          </div>
        )}

        {isDocError && (
          <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
            <p className="max-w-md text-sm text-[var(--text-secondary)]">
              Could not display this document inline. Use the buttons below to open or save it directly.
            </p>
            <div className="flex flex-wrap justify-center gap-3">
              <a
                href={url}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 text-sm font-semibold text-[var(--text-primary)]"
              >
                <ExternalLink size={15} />
                <span>Open PDF</span>
              </a>
              <a
                href={url}
                download={fileName}
                className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-[var(--text-primary)] px-4 text-sm font-semibold text-[var(--bg-main)]"
              >
                <Download size={15} />
                <span>Download PDF</span>
              </a>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
