import { ArrowLeft } from "lucide-react";
import {
  EXPO_ROUTES,
  netshareExpoConfig,
} from "../../data/netshareExpoConfig";
import { useRouter } from "../../context/routerStore";
import VideoEmbedViewer from "./VideoEmbedViewer";

export default function ExpoVideoPage() {
  const { navigate } = useRouter();
  const { video } = netshareExpoConfig;

  return (
    <main className="expo-page-bg text-[var(--text-primary)] py-3 sm:py-5">
      <div className="mx-auto w-full max-w-[var(--max-content)] px-3.5 sm:px-7 lg:px-8 space-y-3 sm:space-y-4">
        <button
          type="button"
          onClick={() => navigate(EXPO_ROUTES.hub)}
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft size={14} />
          <span>Back to NetShare</span>
        </button>

        <h1 className="font-display border-b border-[var(--border-subtle)] pb-3 text-xl sm:text-2xl font-bold leading-tight text-[var(--text-primary)]">
          {video.title}
        </h1>

        <VideoEmbedViewer video={video} />
      </div>
    </main>
  );
}
