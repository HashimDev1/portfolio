import { useEffect, useState } from "react";
import { Download, ExternalLink, FileText, Loader2 } from "lucide-react";

/**
 * Verifies a PDF resource exists and returns application/pdf before rendering
 * an inline viewer (preventing SPA fallback HTML from showing inside an iframe).
 */
export default function PdfResourceViewer({
  url,
  fileName = "document.pdf",
  title = "Document Preview",
  missingTitle = "PDF not uploaded yet",
  missingDescription = "This permanent page is ready. Once the PDF file is uploaded and configured, it will appear here automatically without changing the QR code.",
  setupHint = null,
  compact = false,
}) {
  const [checkResult, setCheckResult] = useState({
    url: null,
    status: "missing", // ready | missing
  });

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

  return (
    <div className="studio-card overflow-hidden">
      {/* Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 sm:px-5">
        <div className="flex min-w-0 items-center gap-2">
          <FileText size={16} className="shrink-0 text-[var(--accent)]" />
          <span className="truncate text-sm font-medium text-[var(--text-primary)]">
            {title}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <a
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            <ExternalLink size={14} />
            <span>View Full PDF</span>
          </a>

          <a
            href={url}
            download={fileName}
            className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-[var(--text-primary)] px-3.5 text-xs font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90"
          >
            <Download size={14} />
            <span>Download PDF</span>
          </a>
        </div>
      </div>

      {/* Inline PDF Embed */}
      <div className="bg-[var(--bg-secondary)]">
        <object
          data={url}
          type="application/pdf"
          aria-label={title}
          className={`w-full ${compact ? "h-[460px]" : "h-[68vh] min-h-[500px] sm:h-[780px]"}`}
        >
          <div className="flex flex-col items-center justify-center gap-4 p-8 text-center">
            <p className="max-w-md text-sm text-[var(--text-secondary)]">
              Your browser cannot display embedded PDFs inline. Use the buttons below to view or save the document directly.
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
      </div>
    </div>
  );
}
