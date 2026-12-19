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
    <main className="bg-[var(--bg-main)] text-[var(--text-primary)] py-8 sm:py-12">
      <div className="container-studio space-y-8">
        <div>
          <button
            type="button"
            onClick={() => navigate(EXPO_ROUTES.hub)}
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <ArrowLeft size={15} />
            <span>Back to NetShare</span>
          </button>
        </div>

        <header className="max-w-3xl space-y-3 border-b border-[var(--border-subtle)] pb-8">
          <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
            {project.eventLabel} · Demonstration Video
          </p>
          <h1 className="font-display text-3xl sm:text-4xl font-bold text-[var(--text-primary)]">
            {video.title}
          </h1>
          <p className="text-base leading-7 text-[var(--text-secondary)]">
            {video.description}
          </p>
        </header>

        <VideoEmbedViewer video={video} />
      </div>
    </main>
  );
}
