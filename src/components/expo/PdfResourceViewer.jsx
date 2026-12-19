import { useEffect, useRef, useState } from "react";
import {
  Download,
  ExternalLink,
  FileText,
  Loader2,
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

function PdfCanvasPage({ pdfDoc, pageNumber, containerWidth, zoom }) {
  const canvasRef = useRef(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    let cancelled = false;
    let renderTask = null;

    async function renderPage() {
      const canvas = canvasRef.current;
      if (!canvas || !pdfDoc || containerWidth <= 0) return;

      try {
        const page = await pdfDoc.getPage(pageNumber);
        if (cancelled) return;

        const baseViewport = page.getViewport({ scale: 1 });
        const targetCssWidth = Math.max(220, containerWidth * zoom);
        const cssScale = targetCssWidth / baseViewport.width;

        // Render cleanly at 2x–3x native CSS pixels (without excessive downscaling)
        // so text is silky-smooth when reading AND sharp when zooming in.
        const dpr = window.devicePixelRatio || 1;
        const sharpMultiplier = Math.max(Math.min(dpr, 3), 2);
        let pixelScale = cssScale * sharpMultiplier;

        const maxDim = Math.max(baseViewport.width, baseViewport.height);
        if (maxDim * pixelScale > MAX_CANVAS_DIM) {
          pixelScale = MAX_CANVAS_DIM / maxDim;
        }
        const totalPixels =
          baseViewport.width * pixelScale * (baseViewport.height * pixelScale);
        if (totalPixels > MAX_CANVAS_PIXELS) {
          pixelScale *= Math.sqrt(MAX_CANVAS_PIXELS / totalPixels);
        }

        const viewport = page.getViewport({ scale: pixelScale });
        const displayHeight = Math.round(baseViewport.height * cssScale);

        canvas.width = Math.ceil(viewport.width);
        canvas.height = Math.ceil(viewport.height);
        canvas.style.width = `${Math.round(targetCssWidth)}px`;
        canvas.style.height = zoom <= 1 ? "auto" : `${displayHeight}px`;
        canvas.style.maxWidth = zoom <= 1 ? "100%" : "none";

        const context = canvas.getContext("2d", { alpha: false });
        if (!context) return;

        context.imageSmoothingEnabled = true;
        context.imageSmoothingQuality = "high";
        context.fillStyle = "#ffffff";
        context.fillRect(0, 0, canvas.width, canvas.height);

        renderTask = page.render({
          canvasContext: context,
          viewport,
          background: "#ffffff",
        });

        await renderTask.promise;
        if (!cancelled) {
          setRendered(true);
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
    };
  }, [pdfDoc, pageNumber, containerWidth, zoom]);

  return (
    <div
      className={`pdf-sheet relative mx-auto overflow-hidden rounded-[6px] bg-white ${
        zoom <= 1 ? "w-fit max-w-full" : "w-fit max-w-none"
      } ${!rendered ? "min-h-[260px] min-w-[200px]" : ""}`}
    >
      {!rendered && (
        <div className="absolute inset-0 flex items-center justify-center bg-white text-neutral-500">
          <Loader2 size={20} className="animate-spin" />
        </div>
      )}
      <canvas
        ref={canvasRef}
        aria-label={`Page ${pageNumber}`}
        className={`block mx-auto ${rendered ? "opacity-100" : "opacity-0"}`}
      />
    </div>
  );
}

function detectNativePdfSupport() {
  if (typeof window === "undefined" || typeof navigator === "undefined") {
    return false;
  }
  const hasViewer = navigator.pdfViewerEnabled === true;
  const isTouchMobile =
    window.innerWidth < 768 ||
    /android|iphone|ipad|ipod|mobile/i.test(navigator.userAgent || "");
  return hasViewer && !isTouchMobile;
}

/**
 * Verifies a PDF resource exists and returns application/pdf before rendering:
 * - Desktop browsers with built-in PDF viewer: embeds the real native PDF
 *   (selectable text, clickable links, infinite vector zoom, print/search).
 * - Mobile / in-app QR browsers without inline PDF support: renders pages
 *   inline via PDF.js canvases so visitors still see the document immediately.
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
  const [useNativePdf] = useState(detectNativePdfSupport);
  const [checkResult, setCheckResult] = useState({
    url: null,
    status: "missing", // ready | missing
  });
  const [pdfState, setPdfState] = useState({
    url: null,
    doc: null,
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

  // 2. Measure the outer card width for PDF.js canvas rendering on mobile/fallback.
  useEffect(() => {
    if (status !== "ready" || useNativePdf) return undefined;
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

      // Subtract a 4px safety cushion for the page border.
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
  }, [status, maxPageWidth, useNativePdf]);

  // 3. Load PDF document with PDF.js only when native inline PDF viewer isn't used.
  useEffect(() => {
    if (status !== "ready" || !url || useNativePdf) return undefined;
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
          numPages: doc.numPages,
          error: false,
        });
      } catch (err) {
        console.error("PDF.js failed to load document:", err);
        if (!cancelled) {
          setPdfState({
            url,
            doc: null,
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
  }, [status, url, useNativePdf]);

  const isDocReady = pdfState.url === url && pdfState.doc && !pdfState.error;
  const isDocError = pdfState.url === url && pdfState.error;
  const isDocLoading = status === "ready" && !isDocReady && !isDocError;

  if (status === "loading") {
    return (
      <div className="studio-card flex flex-col items-center justify-center gap-3 p-10 text-center">
        <Loader2 size={22} className="animate-spin text-[var(--accent)]" />
        <p className="text-sm text-[var(--text-secondary)]">
          Checking document availability…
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
      {/* Toolbar: compact 2-row on mobile, single row on desktop */}
      <div className="flex flex-col gap-2 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-5 sm:py-3">
        <div className="flex min-w-0 items-center justify-between gap-2 sm:justify-start">
          <div className="flex min-w-0 items-center gap-1.5 sm:gap-2">
            <FileText size={15} className="shrink-0 text-[var(--accent)]" />
            <span className="truncate text-xs sm:text-sm font-medium text-[var(--text-primary)]">
              {title}
            </span>
          </div>
          {!useNativePdf && isDocReady && (
            <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-[var(--text-secondary)]">
              {pdfState.numPages} {pdfState.numPages === 1 ? "page" : "pages"}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-1.5 sm:justify-end sm:gap-2">
          {!useNativePdf && isDocReady && (
            <div className="inline-flex shrink-0 items-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)]">
              <button
                type="button"
                onClick={() => setZoom((z) => getNextZoom(z, -1))}
                disabled={zoom <= MIN_ZOOM}
                aria-label="Zoom out"
                className="inline-flex h-8 w-7 sm:h-9 sm:w-8 items-center justify-center text-[var(--text-primary)] transition-opacity hover:bg-[var(--surface-hover)] disabled:opacity-35"
              >
                <ZoomOut size={13} />
              </button>
              <button
                type="button"
                onClick={() => setZoom(1)}
                title="Reset zoom to 100%"
                aria-label="Reset zoom to 100%"
                className="min-w-[42px] sm:min-w-[48px] px-1 text-[11px] sm:text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                {Math.round(zoom * 100)}%
              </button>
              <button
                type="button"
                onClick={() => setZoom((z) => getNextZoom(z, 1))}
                disabled={zoom >= MAX_ZOOM}
                aria-label="Zoom in"
                className="inline-flex h-8 w-7 sm:h-9 sm:w-8 items-center justify-center text-[var(--text-primary)] transition-opacity hover:bg-[var(--surface-hover)] disabled:opacity-35"
              >
                <ZoomIn size={13} />
              </button>
            </div>
          )}

          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            <a
              href={url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 sm:h-9 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 sm:px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
            >
              <ExternalLink size={13} />
              <span className={compact ? "" : "sm:hidden"}>Open</span>
              {!compact && <span className="hidden sm:inline">View Full PDF</span>}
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

      {/* Real native PDF on desktop; PDF.js canvas fallback on mobile */}
      {useNativePdf ? (
        <div className="pdf-stage">
          <iframe
            src={`${url}#view=FitH`}
            title={title}
            className={`block w-full border-0 bg-white ${
              compact ? "h-[600px]" : "h-[82vh] min-h-[680px]"
            }`}
          />
        </div>
      ) : (
        <div
          ref={viewerRef}
          className={`pdf-stage p-2.5 sm:p-6 overflow-x-auto ${
            compact ? "max-h-[560px] overflow-y-auto" : ""
          }`}
        >
          {isDocLoading && (
            <div className="flex flex-col items-center justify-center gap-3 py-16 text-center">
              <Loader2 size={22} className="animate-spin text-[var(--accent)]" />
              <p className="text-sm text-[var(--text-secondary)]">
                Loading document pages…
              </p>
            </div>
          )}

          {isDocReady && containerWidth > 0 && (
            <div className="flex flex-col items-center gap-4">
              {pages.map((pageNumber) => (
                <PdfCanvasPage
                  key={`${url}-p${pageNumber}`}
                  pdfDoc={pdfState.doc}
                  pageNumber={pageNumber}
                  containerWidth={containerWidth}
                  zoom={zoom}
                />
              ))}
            </div>
          )}

          {isDocError && (
            <object
              data={url}
              type="application/pdf"
              aria-label={title}
              className={`w-full ${compact ? "h-[460px]" : "h-[68vh] min-h-[500px] sm:h-[780px]"}`}
            >
              <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
                <p className="max-w-md text-sm text-[var(--text-secondary)]">
                  Could not preview this PDF inline. Use the buttons below to view or save the document directly.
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
            </object>
          )}
        </div>
      )}
    </div>
  );
}
