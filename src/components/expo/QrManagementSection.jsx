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

  return (
    <section
      id="qr-codes"
      aria-labelledby="expo-qr-heading"
      className="border-t border-[var(--border-subtle)] pt-14"
    >
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 text-sm font-medium text-[var(--accent)]">
            <QrCode size={16} />
            <span>Permanent Expo QR Codes</span>
          </div>
          <h2
            id="expo-qr-heading"
            className="font-display mt-2 text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
          >
            Print-Ready QR Destinations
          </h2>
          <p className="mt-2 text-sm sm:text-base leading-6 text-[var(--text-secondary)]">
            Generated directly in your browser from permanent URLs — zero subscriptions or expiring redirects. Replace PDFs or videos anytime without reprinting a single QR code.
          </p>
        </div>
      </div>

      <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {EXPO_QR_DESTINATIONS.map((item) => {
          const svgMarkup = svgMap[item.id];
          const isCopied = copiedId === item.id;

          return (
            <article
              key={item.id}
              className="studio-card flex flex-col justify-between p-5"
            >
              <div>
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                      {item.label}
                    </h3>
                    <p className="mt-0.5 text-xs text-[var(--text-secondary)]">
                      {item.subtitle}
                    </p>
                  </div>
                </div>

                {/* High-contrast white QR tile for reliable scanning in dark or light themes */}
                <div className="mt-4 flex justify-center rounded-[14px] border border-[var(--border-subtle)] bg-white p-3.5">
                  {svgMarkup ? (
                    <div
                      aria-label={`QR code for ${item.label}`}
                      className="h-40 w-40 [&>svg]:h-full [&>svg]:w-full"
                      dangerouslySetInnerHTML={{ __html: svgMarkup }}
                    />
                  ) : (
                    <div className="h-40 w-40 animate-pulse rounded-[8px] bg-zinc-200" />
                  )}
                </div>

                {/* Actual Permanent URL */}
                <div className="mt-3.5 flex items-center justify-between gap-2 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 py-2">
                  <span className="truncate font-mono text-[11px] text-[var(--text-secondary)]">
                    {item.url}
                  </span>
                  <button
                    type="button"
                    onClick={() => handleCopy(item)}
                    aria-label={`Copy URL for ${item.label}`}
                    className="shrink-0 text-[var(--text-muted)] transition-colors hover:text-[var(--text-primary)]"
                  >
                    {isCopied ? (
                      <Check size={14} className="text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Copy size={14} />
                    )}
                  </button>
                </div>
              </div>

              {/* Actions */}
              <div className="mt-4 flex flex-wrap items-center gap-2 pt-3 border-t border-[var(--border-subtle)]">
                <button
                  type="button"
                  onClick={() => handleDownloadPng(item)}
                  className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-[8px] bg-[var(--text-primary)] px-3 text-xs font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90"
                >
                  <Download size={13} />
                  <span>PNG</span>
                </button>

                <button
                  type="button"
                  onClick={() => handleDownloadSvg(item)}
                  className="inline-flex h-9 flex-1 items-center justify-center gap-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <Download size={13} />
                  <span>SVG</span>
                </button>

                <button
                  type="button"
                  onClick={() => navigate(item.route)}
                  aria-label={`Open ${item.label} page`}
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  <ExternalLink size={14} />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
