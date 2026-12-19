import { ArrowLeft } from "lucide-react";
import {
  EXPO_ROUTES,
  netshareExpoConfig,
} from "../../data/netshareExpoConfig";
import { useRouter } from "../../context/routerStore";
import VideoEmbedViewer from "./VideoEmbedViewer";

export default function ExpoVideoPage() {
  const { navigate } = useRouter();
  const { video, project } = netshareExpoConfig;

  return (
    <main className="bg-[var(--bg-main)] text-[var(--text-primary)] py-3 sm:py-10">
      <div className="mx-auto w-full max-w-[var(--max-content)] px-3.5 sm:px-7 lg:px-8 space-y-3 sm:space-y-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(EXPO_ROUTES.hub)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <ArrowLeft size={14} />
            <span>Back to NetShare</span>
          </button>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] sm:hidden">
            Video
          </span>
        </div>

        <header className="max-w-3xl space-y-1 sm:space-y-2.5 border-b border-[var(--border-subtle)] pb-3 sm:pb-6">
          <p className="hidden sm:block text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            {project.eventLabel} · Demonstration Video
          </p>
          <h1 className="font-display text-xl sm:text-4xl font-bold leading-tight text-[var(--text-primary)]">
            {video.title}
          </h1>
          <p className="text-xs sm:text-base leading-5 sm:leading-7 text-[var(--text-secondary)]">
            {video.description}
          </p>
        </header>

        <VideoEmbedViewer video={video} />
      </div>
    </main>
  );
}
