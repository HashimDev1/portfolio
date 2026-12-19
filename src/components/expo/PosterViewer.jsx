import { useEffect, useState } from "react";
import { Download, ExternalLink, Image as ImageIcon, Maximize2, X } from "lucide-react";
import PdfResourceViewer from "./PdfResourceViewer";

export default function PosterViewer({ poster, compact = false }) {
  const [imageCheck, setImageCheck] = useState({ url: null, ok: false });
  const [fullscreenOpen, setFullscreenOpen] = useState(false);

  const imageUrl = poster?.imageUrl || null;
  const pdfUrl = poster?.pdfUrl || null;

  useEffect(() => {
    if (!imageUrl) return undefined;
    let cancelled = false;

    async function verifyImage() {
      try {
        const res = await fetch(imageUrl, { method: "HEAD" });
        const contentType = (res.headers.get("content-type") || "").toLowerCase();
        if (!cancelled) {
          setImageCheck({
            url: imageUrl,
            ok: res.ok && contentType.startsWith("image/"),
          });
        }
      } catch {
        if (!cancelled) {
          setImageCheck({ url: imageUrl, ok: false });
        }
      }
    }

    verifyImage();
    return () => {
      cancelled = true;
    };
  }, [imageUrl]);

  useEffect(() => {
    if (!fullscreenOpen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setFullscreenOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [fullscreenOpen]);

  const hasValidImage = Boolean(imageUrl) && imageCheck.url === imageUrl && imageCheck.ok;

  if (!hasValidImage && !pdfUrl) {
    return (
      <div className="studio-card flex flex-col items-center justify-center gap-4 p-8 sm:p-10 text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent)]">
          <ImageIcon size={22} />
        </span>
        <div className="max-w-lg space-y-2">
          <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            Project poster not uploaded yet
          </h3>
          <p className="text-sm leading-6 text-[var(--text-secondary)]">
            This permanent poster link is active. Once the final poster PDF or image preview is added in the central config, visitors scanning this QR code will see it immediately.
          </p>
          {poster?.setupHint && (
            <p className="pt-1 font-mono text-xs text-[var(--text-muted)] break-all">
              Expected: {poster.setupHint}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {hasValidImage && (
        <div className="studio-card overflow-hidden">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 sm:px-5">
            <span className="text-sm font-medium text-[var(--text-primary)]">
              {poster.title}
            </span>
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setFullscreenOpen(true)}
                className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                <Maximize2 size={14} />
                <span>Full-Size View</span>
              </button>

              {pdfUrl && (
                <a
                  href={pdfUrl}
                  download={poster.pdfFileName || "NetShare_Poster.pdf"}
                  className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-[var(--text-primary)] px-3.5 text-xs font-semibold text-[var(--bg-main)] hover:opacity-90"
                >
                  <Download size={14} />
                  <span>Download PDF</span>
                </a>
              )}
            </div>
          </div>

          <button
            type="button"
            onClick={() => setFullscreenOpen(true)}
            aria-label="Open full-size poster preview"
            className="block w-full bg-[var(--bg-secondary)] p-4 sm:p-6 text-center"
          >
            <img
              src={imageUrl}
              alt={poster.title}
              className={`mx-auto rounded-[10px] border border-[var(--border-subtle)] object-contain ${
                compact ? "max-h-[420px]" : "max-h-[75vh]"
              }`}
            />
          </button>
        </div>
      )}

      {(!compact || !hasValidImage) && pdfUrl && (
        <PdfResourceViewer
          url={pdfUrl}
          fileName={poster.pdfFileName || "NetShare_Poster.pdf"}
          title={`${poster.title} (PDF)`}
          missingTitle="Poster PDF not uploaded yet"
          setupHint={poster.setupHint}
          compact={compact}
          maxPageWidth={1000}
        />
      )}

      {hasValidImage && fullscreenOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={poster.title}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/92 p-4 backdrop-blur-md sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 text-white">
            <h3 className="text-base sm:text-lg font-semibold">{poster.title}</h3>
            <div className="flex items-center gap-2">
              {pdfUrl && (
                <a
                  href={pdfUrl}
                  download={poster.pdfFileName || "NetShare_Poster.pdf"}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-white/20"
                >
                  <Download size={14} />
                  <span>PDF</span>
                </a>
              )}
              <a
                href={imageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-white/20"
              >
                <ExternalLink size={14} />
                <span>Original</span>
              </a>
              <button
                type="button"
                onClick={() => setFullscreenOpen(false)}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-white/20"
              >
                <X size={15} />
                <span>Close</span>
              </button>
            </div>
          </div>

          <div className="my-4 flex flex-1 items-center justify-center overflow-auto">
            <img
              src={imageUrl}
              alt={poster.title}
              className="max-h-full max-w-full rounded-[10px] object-contain"
            />
          </div>
        </div>
      )}
    </div>
  );
}
