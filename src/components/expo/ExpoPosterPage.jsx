import { ArrowLeft } from "lucide-react";
import {
  EXPO_ROUTES,
  netshareExpoConfig,
} from "../../data/netshareExpoConfig";
import { useRouter } from "../../context/routerStore";
import PosterViewer from "./PosterViewer";

export default function ExpoPosterPage() {
  const { navigate } = useRouter();
  const { poster, project } = netshareExpoConfig;

  return (
    <main className="expo-page-bg text-[var(--text-primary)] py-2.5 sm:py-4">
      <div className="mx-auto w-full max-w-[var(--max-content)] px-3.5 sm:px-7 lg:px-8 space-y-2.5 sm:space-y-3">
        <div className="flex items-center justify-between gap-3">
          <button
            type="button"
            onClick={() => navigate(EXPO_ROUTES.hub)}
            className="inline-flex shrink-0 items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <ArrowLeft size={14} />
            <span>Back to NetShare</span>
          </button>
          <span className="truncate text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)]">
            <span className="sm:hidden">Poster</span>
            <span className="hidden sm:inline">{project.eventLabel} · Exhibition Poster</span>
          </span>
        </div>

        <header className="flex flex-col gap-1 border-b border-[var(--border-subtle)] pb-2.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-6 sm:pb-3">
          <h1 className="font-display shrink-0 text-xl sm:text-2xl font-bold leading-tight text-[var(--text-primary)]">
            {poster.title}
          </h1>
          <p className="hidden sm:block text-sm text-[var(--text-secondary)]">
            Problem, architecture, core services, stack &amp; team credits.
          </p>
        </header>

        <PosterViewer poster={poster} />
      </div>
    </main>
  );
}
