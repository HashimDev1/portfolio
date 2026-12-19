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
const MAX_ZOOM = 4;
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

function PdfCanvasPage({ pdfDoc, pageNumber, containerWidth, fitHeight, zoom }) {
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
        const aspect = baseViewport.width / baseViewport.height;
        const fitByHeight = fitHeight > 0 ? fitHeight * aspect : Infinity;
        const baseFitWidth = Math.max(200, Math.min(containerWidth, fitByHeight));
        const targetCssWidth = Math.max(200, baseFitWidth * zoom);
        const cssScale = targetCssWidth / baseViewport.width;

        // Render at a crisp high-res bitmap floor even at Fit-to-Screen so
        // BOTH browser pinch/Ctrl+ zoom AND toolbar zoom stay razor-sharp.
        const isMobile = window.innerWidth < 640;
        const dpr = window.devicePixelRatio || 1;
        const sharpMultiplier = Math.max(Math.min(dpr, 3), 2);
        const minBitmapWidth = isMobile ? 1400 : 2200;
        const floorScale = minBitmapWidth / baseViewport.width;
        let pixelScale = Math.max(cssScale * sharpMultiplier, floorScale);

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
  }, [pdfDoc, pageNumber, containerWidth, fitHeight, zoom]);

  return (
    <div
      className={`relative mx-auto overflow-hidden rounded-[6px] border border-black/10 bg-white shadow-sm ${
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

/**
 * Verifies a PDF resource exists and returns application/pdf before rendering
 * every page inline via PDF.js canvases (works on Android Chrome, iOS Safari,
 * in-app QR browsers, and desktop browsers). Falls back to native PDF embed
 * if canvas rendering fails.
 */
export default function PdfResourceViewer({
  url,
  fileName = "document.pdf",
  title = "Document Preview",
  missingTitle = "PDF not uploaded yet",
  missingDescription = "This permanent page is ready. Once the PDF file is uploaded and configured, it will appear here automatically without changing the QR code.",
  setupHint = null,
  compact = false,
  maxPageWidth = 760,
}) {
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
  const [fitHeight, setFitHeight] = useState(0);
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

  // 2. Measure the outer card width AND viewport-fit height so each single-page
  // PDF fits cleanly on one screen without ResizeObserver feedback loops.
  useEffect(() => {
    if (status !== "ready") return undefined;
    const card = cardRef.current;
    const node = viewerRef.current;
    if (!card || !node) return undefined;

    const updateBounds = () => {
      const cardRect = card.getBoundingClientRect();
      const cardStyle = window.getComputedStyle(card);
      const borderX =
        parseFloat(cardStyle.borderLeftWidth || "0") +
        parseFloat(cardStyle.borderRightWidth || "0");
      const nodeStyle = window.getComputedStyle(node);
      const padX =
        parseFloat(nodeStyle.paddingLeft || "0") +
        parseFloat(nodeStyle.paddingRight || "0");
      const padY =
        parseFloat(nodeStyle.paddingTop || "0") +
        parseFloat(nodeStyle.paddingBottom || "0");

      // Subtract a 2px safety cushion for the page border.
      const inner = Math.floor(cardRect.width - borderX - padX - 2);
      const nextWidth = Math.max(0, Math.min(inner, maxPageWidth));
      setContainerWidth((prev) =>
        prev === 0 || Math.abs(nextWidth - prev) >= 4 ? nextWidth : prev
      );

      let nextHeight = 0;
      if (compact) {
        // Fit the full single page cleanly inside the compact preview frame.
        nextHeight = 460;
      } else if (window.innerWidth >= 640) {
        // On tablets/desktops, fit the entire PDF page inside one screen.
        const nodeTop = node.getBoundingClientRect().top + window.scrollY;
        const available = window.innerHeight - nodeTop - padY - 24;
        nextHeight = Math.max(420, Math.floor(available));
      } else {
        // On mobile phones, fit by width so text stays readable (no skinny strip).
        nextHeight = 0;
      }

      setFitHeight((prev) =>
        prev === nextHeight || (prev > 0 && Math.abs(nextHeight - prev) < 6)
          ? prev
          : nextHeight
      );
    };

    updateBounds();

    let ro = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateBounds);
      ro.observe(card);
    }
    window.addEventListener("resize", updateBounds);

    return () => {
      if (ro) ro.disconnect();
      window.removeEventListener("resize", updateBounds);
    };
  }, [status, maxPageWidth, compact]);

  // 3. Load PDF document with PDF.js for universal inline rendering.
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
  }, [status, url]);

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
          {setupHint && (
            <p className="pt-1 font-mono text-xs text-[var(--text-muted)] break-all">
              Expected file: {setupHint}
            </p>
          )}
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
          {isDocReady && (
            <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-[var(--text-secondary)]">
              {pdfState.numPages} {pdfState.numPages === 1 ? "page" : "pages"}
            </span>
          )}
        </div>

        <div className="flex items-center justify-between gap-1.5 sm:justify-end sm:gap-2">
          {isDocReady && (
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
                title="Reset to fit screen"
                aria-label="Reset zoom to fit screen"
                className="min-w-[42px] sm:min-w-[48px] px-1 text-[11px] sm:text-xs font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              >
                {zoom === 1 ? "Fit" : `${Math.round(zoom * 100)}%`}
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

      {/* Inline Rendered PDF Viewer */}
      <div
        ref={viewerRef}
        className={`bg-[var(--bg-secondary)] p-2 sm:p-3 overflow-auto ${
          compact ? "max-h-[500px]" : zoom > 1 ? "max-h-[78vh]" : ""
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
                fitHeight={fitHeight}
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
    </div>
  );
}
