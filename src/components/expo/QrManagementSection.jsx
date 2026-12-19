import { useEffect, useState } from "react";
import QRCode from "qrcode";
import { Check, Copy, Download, ExternalLink, QrCode } from "lucide-react";
import { EXPO_QR_DESTINATIONS } from "../../data/netshareExpoConfig";
import { useRouter } from "../../context/routerStore";

function triggerDownload(dataUrlOrBlob, filename, isBlob = false) {
  const link = document.createElement("a");
  const href = isBlob ? URL.createObjectURL(dataUrlOrBlob) : dataUrlOrBlob;
  link.href = href;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  if (isBlob) {
    setTimeout(() => URL.revokeObjectURL(href), 500);
  }
}

export default function QrManagementSection() {
  const { navigate } = useRouter();
  const [svgMap, setSvgMap] = useState({});
  const [copiedId, setCopiedId] = useState(null);

  useEffect(() => {
    let cancelled = false;

    async function generateAllSvgs() {
      const entries = await Promise.all(
        EXPO_QR_DESTINATIONS.map(async (item) => {
          const svg = await QRCode.toString(item.url, {
            type: "svg",
            errorCorrectionLevel: "M",
            margin: 3,
            color: {
              dark: "#09090B",
              light: "#FFFFFF",
            },
          });
          return [item.id, svg];
        })
      );

      if (!cancelled) {
        setSvgMap(Object.fromEntries(entries));
      }
    }

    generateAllSvgs();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleDownloadPng = async (item) => {
    const dataUrl = await QRCode.toDataURL(item.url, {
      width: 1024,
      margin: 4,
      errorCorrectionLevel: "H",
      color: {
        dark: "#000000",
        light: "#FFFFFF",
      },
    });
    triggerDownload(dataUrl, `${item.fileSlug}.png`, false);
  };

  const handleDownloadSvg = async (item) => {
    const svgString =
      svgMap[item.id] ||
      (await QRCode.toString(item.url, {
        type: "svg",
        errorCorrectionLevel: "H",
        margin: 4,
        color: {
          dark: "#000000",
          light: "#FFFFFF",
        },
      }));
    const blob = new Blob([svgString], { type: "image/svg+xml;charset=utf-8" });
    triggerDownload(blob, `${item.fileSlug}.svg`, true);
  };

  const handleCopy = async (item) => {
    try {
      await navigator.clipboard.writeText(item.url);
      setCopiedId(item.id);
      setTimeout(() => setCopiedId((prev) => (prev === item.id ? null : prev)), 2000);
    } catch {
      // Clipboard API unavailable in restricted context
    }
  };

  const [featured, ...individual] = EXPO_QR_DESTINATIONS;

  const renderQrCard = (item) => {
    const svgMarkup = svgMap[item.id];
    const isCopied = copiedId === item.id;

    return (
      <article
        key={item.id}
        className="studio-card flex flex-col justify-between p-4"
      >
        <div>
          <h3 className="font-display text-sm font-semibold text-[var(--text-primary)]">
            {item.label}
          </h3>

          <div className="mt-3 flex justify-center rounded-[12px] border border-[var(--border-subtle)] bg-white p-2.5">
            {svgMarkup ? (
              <div
                aria-label={`QR code for ${item.label}`}
                className="h-32 w-32 [&>svg]:h-full [&>svg]:w-full"
                dangerouslySetInnerHTML={{ __html: svgMarkup }}
              />
            ) : (
              <div className="h-32 w-32 animate-pulse rounded-[8px] bg-zinc-200" />
            )}
          </div>

          <div className="mt-3 flex items-center justify-between gap-2 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1.5">
            <span className="truncate font-mono text-[10px] text-[var(--text-secondary)]">
              {item.route}
            </span>
            <button
              type="button"
              onClick={() => handleCopy(item)}
              aria-label={`Copy URL for ${item.label}`}
              className="shrink-0 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
            >
              {isCopied ? (
                <Check size={13} className="text-emerald-600 dark:text-emerald-400" />
              ) : (
                <Copy size={13} />
              )}
            </button>
          </div>
        </div>

        <div className="mt-3 flex items-center gap-1.5 border-t border-[var(--border-subtle)] pt-3">
          <button
            type="button"
            onClick={() => handleDownloadPng(item)}
            className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-[7px] bg-[var(--text-primary)] px-2 text-xs font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90"
          >
            <Download size={12} />
            <span>PNG</span>
          </button>

          <button
            type="button"
            onClick={() => handleDownloadSvg(item)}
            className="inline-flex h-8 flex-1 items-center justify-center gap-1 rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
          >
            <Download size={12} />
            <span>SVG</span>
          </button>

          <button
            type="button"
            onClick={() => navigate(item.route)}
            aria-label={`Open ${item.label} page`}
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[7px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
          >
            <ExternalLink size={13} />
          </button>
        </div>
      </article>
    );
  };

  const featuredSvg = featured ? svgMap[featured.id] : null;
  const isFeaturedCopied = featured && copiedId === featured.id;

  return (
    <section
      id="qr-codes"
      aria-labelledby="expo-qr-heading"
      className="border-t border-[var(--border-subtle)] pt-10"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-xs font-semibold text-[var(--accent)]">
            04
          </span>
          <h2
            id="expo-qr-heading"
            className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]"
          >
            QR Codes
          </h2>
        </div>
        <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
          Permanent links — print-ready PNG &amp; SVG
        </p>
      </div>

      {/* Featured All-in-One Exhibition Pass */}
      {featured && (
        <article className="studio-card mt-5 flex flex-col gap-5 p-5 sm:flex-row sm:items-center sm:p-6">
          <div className="mx-auto flex shrink-0 justify-center rounded-[14px] border border-[var(--border-subtle)] bg-white p-3 sm:mx-0">
            {featuredSvg ? (
              <div
                aria-label={`QR code for ${featured.label}`}
                className="h-32 w-32 [&>svg]:h-full [&>svg]:w-full"
                dangerouslySetInnerHTML={{ __html: featuredSvg }}
              />
            ) : (
              <div className="h-32 w-32 animate-pulse rounded-[8px] bg-zinc-200" />
            )}
          </div>

          <div className="min-w-0 flex-1 space-y-3 text-center sm:text-left">
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-medium text-[var(--accent)]">
                <QrCode size={13} />
                <span>Main Exhibition Pass</span>
              </span>
              <h3 className="font-display mt-0.5 text-lg sm:text-xl font-bold text-[var(--text-primary)]">
                {featured.label}
              </h3>
            </div>

            <div className="flex items-center justify-between gap-2 rounded-[9px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2">
              <span className="truncate font-mono text-xs text-[var(--text-secondary)]">
                {featured.url}
              </span>
              <button
                type="button"
                onClick={() => handleCopy(featured)}
                aria-label={`Copy URL for ${featured.label}`}
                className="shrink-0 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
              >
                {isFeaturedCopied ? (
                  <Check size={14} className="text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <Copy size={14} />
                )}
              </button>
            </div>

            <div className="flex flex-wrap justify-center gap-2 sm:justify-start">
              <button
                type="button"
                onClick={() => handleDownloadPng(featured)}
                className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-[var(--text-primary)] px-4 text-xs font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90"
              >
                <Download size={13} />
                <span>Download PNG</span>
              </button>

              <button
                type="button"
                onClick={() => handleDownloadSvg(featured)}
                className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
              >
                <Download size={13} />
                <span>Download SVG</span>
              </button>
            </div>
          </div>
        </article>
      )}

      {/* 4 Balanced Individual QR Cards (zero orphan slot) */}
      <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {individual.map(renderQrCard)}
      </div>
    </section>
  );
}
