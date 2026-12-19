import { useEffect, useState } from "react";
import {
  AlertCircle,
  ExternalLink,
  Loader2,
  Play,
  PlaySquare,
  RotateCcw,
} from "lucide-react";
import { resolveVideoSource } from "../../data/netshareExpoConfig";

function appendAutoplay(embedUrl) {
  if (!embedUrl) return "";
  const sep = embedUrl.includes("?") ? "&" : "?";
  return `${embedUrl}${sep}autoplay=1`;
}

/**
 * Unified NetShare demonstration player supporting:
 * - Local H.264/AAC MP4 via HTML5 <video> (default: /netshare/video/netshare-demo.mp4)
 * - External YouTube / Vimeo embeds (lazy-loaded on click, stays on portfolio)
 * - External direct MP4 / WebM URLs via HTML5 <video>
 *
 * Thumbnail-first, never autoplays with sound, handles missing/broken files gracefully.
 */
export default function VideoEmbedViewer({ video, compact = false }) {
  const resolved = resolveVideoSource(video);
  const thumbnail = video?.videoThumbnail || null;
  const title = video?.title || "NetShare Project Demonstration";

  const [checkState, setCheckState] = useState({
    src: null,
    status: "ready", // ready | missing
  });
  const [activatedSrc, setActivatedSrc] = useState(null);
  const [playbackErrorSrc, setPlaybackErrorSrc] = useState(null);

  const isLocalHtml5 =
    resolved.mode === "html5" &&
    resolved.sourceType === "local" &&
    Boolean(resolved.src);

  // Verify local MP4 exists and is not Vercel's SPA HTML fallback (/index.html).
  useEffect(() => {
    if (!isLocalHtml5) return undefined;
    let cancelled = false;

    async function verifyLocalVideo() {
      try {
        const res = await fetch(resolved.src, { method: "HEAD" });
        const contentType = (res.headers.get("content-type") || "").toLowerCase();
        const isHtmlFallback = contentType.includes("text/html");
        const isPlayable = res.ok && !isHtmlFallback;
        if (!cancelled) {
          setCheckState({
            src: resolved.src,
            status: isPlayable ? "ready" : "missing",
          });
        }
      } catch {
        if (!cancelled) {
          setCheckState({ src: resolved.src, status: "missing" });
        }
      }
    }

    verifyLocalVideo();
    return () => {
      cancelled = true;
    };
  }, [isLocalHtml5, resolved.src]);

  const localStatus = !isLocalHtml5
    ? "ready"
    : checkState.src === resolved.src
    ? checkState.status
    : "checking";

  const isActivated = activatedSrc === resolved.src && Boolean(resolved.src);
  const hasPlaybackError =
    playbackErrorSrc === resolved.src && Boolean(resolved.src);

  const handlePlay = () => {
    setPlaybackErrorSrc(null);
    setActivatedSrc(resolved.src);
  };

  const handleRetry = () => {
    setPlaybackErrorSrc(null);
    setActivatedSrc(resolved.src);
  };

  // Missing / unconfigured / unsupported state with optional thumbnail preview
  if (
    resolved.mode === "missing" ||
    resolved.mode === "unsupported" ||
    (isLocalHtml5 && localStatus === "missing")
  ) {
    const isUnsupported = resolved.mode === "unsupported";
    const badgeLabel = isUnsupported ? "Video unavailable" : "Coming soon";
    const heading = isUnsupported
      ? "Video preview unavailable"
      : "Demo video coming soon";
    const message = isUnsupported
      ? "This video link cannot be embedded right now. Please check back shortly."
      : "The NetShare demonstration video will be available here shortly.";

    if (compact) {
      return (
        <div className="studio-card flex w-full min-w-0 flex-col overflow-hidden sm:flex-row sm:items-center">
          <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-slate-950 sm:w-64">
            {thumbnail && (
              <img
                src={thumbnail}
                alt={`${title} preview`}
                loading="lazy"
                className="h-full w-full object-cover opacity-55 blur-[1px]"
              />
            )}
            <div className="absolute inset-0 flex items-center justify-center bg-black/50">
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-white/25 bg-black/60 text-sky-300 backdrop-blur-sm">
                {isUnsupported ? <AlertCircle size={20} /> : <PlaySquare size={20} />}
              </span>
            </div>
          </div>

          <div className="flex flex-1 flex-col justify-center gap-1.5 p-4 sm:p-6">
            <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]" />
              {badgeLabel}
            </span>
            <h3 className="font-display text-base sm:text-lg font-semibold text-[var(--text-primary)]">
              {heading}
            </h3>
            <p className="text-sm text-[var(--text-secondary)]">{message}</p>
          </div>
        </div>
      );
    }

    return (
      <div className="studio-card w-full min-w-0 max-w-full overflow-hidden">
        <div className="relative aspect-video w-full overflow-hidden bg-slate-950">
          {thumbnail && (
            <img
              src={thumbnail}
              alt={`${title} preview`}
              loading="lazy"
              className="h-full w-full object-cover opacity-45 blur-[1px]"
            />
          )}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-black/55 p-4 text-center">
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-white/20 bg-black/55 text-sky-300 backdrop-blur-sm">
              {isUnsupported ? <AlertCircle size={22} /> : <PlaySquare size={22} />}
            </span>
            <span className="rounded-full border border-white/20 bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
              {badgeLabel}
            </span>
          </div>
        </div>

        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-3.5 sm:px-5 space-y-1">
          <h3 className="font-display text-sm sm:text-base font-semibold text-[var(--text-primary)]">
            {heading}
          </h3>
          <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
            {message}
          </p>
        </div>
      </div>
    );
  }

  const showExternalLink =
    resolved.sourceType === "external" &&
    resolved.originalUrl &&
    (resolved.provider === "YouTube" || resolved.provider === "Vimeo");

  return (
    <div className="studio-card w-full min-w-0 max-w-full overflow-hidden">
      <div className="relative aspect-video w-full bg-black">
        {/* Checking local MP4 existence */}
        {localStatus === "checking" && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-2.5 bg-[var(--bg-secondary)] text-[var(--text-secondary)]">
            <Loader2 size={22} className="animate-spin text-[var(--accent)]" />
            <span className="text-xs sm:text-sm">Checking video availability…</span>
          </div>
        )}

        {/* Thumbnail-first lazy facade (never autoplays before click) */}
        {localStatus === "ready" && !isActivated && (
          <button
            type="button"
            onClick={handlePlay}
            aria-label={`Play ${title}`}
            className="group relative block h-full w-full cursor-pointer overflow-hidden text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
          >
            {thumbnail ? (
              <img
                src={thumbnail}
                alt={`${title} thumbnail`}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
              />
            ) : (
              <div className="h-full w-full bg-gradient-to-br from-slate-900 via-zinc-900 to-slate-950" />
            )}

            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/20 transition-colors group-hover:via-black/20" />

            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 p-4">
              <span className="inline-flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full border border-white/30 bg-black/65 text-white shadow-lg backdrop-blur-sm transition-transform duration-200 group-hover:scale-105 group-hover:bg-[var(--accent)] group-hover:border-transparent">
                <Play size={24} className="ml-0.5 fill-current" />
              </span>
              <span className="rounded-full border border-white/20 bg-black/55 px-3 py-1 text-xs font-medium text-white backdrop-blur-sm">
                Play Demonstration
              </span>
            </div>
          </button>
        )}

        {/* Activated Embed (YouTube / Vimeo) */}
        {localStatus === "ready" && isActivated && resolved.mode === "embed" && (
          <iframe
            key={resolved.src}
            src={appendAutoplay(resolved.src)}
            title={title}
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share; fullscreen"
            allowFullScreen
            loading="lazy"
            className="h-full w-full border-0"
          />
        )}

        {/* Activated HTML5 Video (Local MP4 / Direct external video URL) */}
        {localStatus === "ready" &&
          isActivated &&
          resolved.mode === "html5" &&
          !hasPlaybackError && (
            <video
              key={resolved.src}
              controls
              autoPlay
              playsInline
              preload="metadata"
              poster={thumbnail || undefined}
              aria-label={title}
              onError={() => setPlaybackErrorSrc(resolved.src)}
              className="h-full w-full bg-black object-contain"
            >
              <source src={resolved.src} type={resolved.mimeType} />
              Your browser does not support HTML5 video playback.
            </video>
          )}

        {/* Playback error fallback for HTML5 video */}
        {hasPlaybackError && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-zinc-950 p-6 text-center">
            <AlertCircle size={26} className="text-amber-400" />
            <div className="max-w-md space-y-1">
              <h3 className="font-display text-base font-semibold text-white">
                Video could not be played
              </h3>
              <p className="text-xs sm:text-sm leading-5 text-zinc-300">
                The video file may be unavailable, blocked by CORS, or encoded in a format your browser does not support. Use H.264 + AAC MP4 for reliable web playback.
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2 pt-1">
              <button
                type="button"
                onClick={handleRetry}
                className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-white px-3.5 text-xs font-semibold text-zinc-950 hover:bg-zinc-200"
              >
                <RotateCcw size={13} />
                <span>Retry</span>
              </button>
              {resolved.originalUrl && (
                <a
                  href={resolved.originalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-white/25 bg-white/10 px-3.5 text-xs font-semibold text-white hover:bg-white/20"
                >
                  <ExternalLink size={13} />
                  <span>Open Video File</span>
                </a>
              )}
            </div>
          </div>
        )}
      </div>

      {/* Compact info bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2.5 sm:px-5 sm:py-3">
        <div className="flex min-w-0 items-center gap-2">
          <p className="truncate text-xs sm:text-sm font-medium text-[var(--text-primary)]">
            {title}
          </p>
          <span className="shrink-0 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2 py-0.5 text-[10px] sm:text-[11px] font-medium text-[var(--text-secondary)]">
            {resolved.provider}
          </span>
        </div>

        {showExternalLink && (
          <a
            href={resolved.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 shrink-0 whitespace-nowrap items-center gap-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
          >
            <span>Watch on {resolved.provider}</span>
            <ExternalLink size={13} />
          </a>
        )}
      </div>
    </div>
  );
}
