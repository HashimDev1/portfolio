import { ExternalLink, PlaySquare } from "lucide-react";
import { getYouTubeEmbedUrl } from "../../data/netshareExpoConfig";

export default function VideoEmbedViewer({ video }) {
  const embedUrl = getYouTubeEmbedUrl(video?.youtubeUrl);

  if (!embedUrl) {
    return (
      <div className="studio-card flex flex-col items-center justify-center gap-4 p-8 sm:p-10 text-center">
        <span className="inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent)]">
          <PlaySquare size={22} />
        </span>
        <div className="max-w-lg space-y-2">
          <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
            Demonstration video link coming soon
          </h3>
          <p className="text-sm leading-6 text-[var(--text-secondary)]">
            This permanent video route is live. Once the YouTube demonstration link is added in the central config, the embedded player will appear here automatically without reprinting the QR code.
          </p>
          {video?.setupHint && (
            <p className="pt-1 font-mono text-xs text-[var(--text-muted)] break-all">
              {video.setupHint}
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="studio-card overflow-hidden">
      <div className="aspect-video w-full bg-black">
        <iframe
          src={embedUrl}
          title={video.title || "NetShare Project Demonstration"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          loading="lazy"
          className="h-full w-full border-0"
        />
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 py-3 sm:px-5">
        <div className="min-w-0">
          <p className="truncate text-sm font-medium text-[var(--text-primary)]">
            {video.title}
          </p>
        </div>

        <a
          href={video.youtubeUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 text-xs font-semibold text-[var(--text-primary)] hover:border-[var(--border-strong)]"
        >
          <span>Watch on YouTube</span>
          <ExternalLink size={14} />
        </a>
      </div>
    </div>
  );
}
