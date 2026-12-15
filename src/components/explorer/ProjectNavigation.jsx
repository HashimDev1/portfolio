import { ArrowLeft, ArrowRight, MessageSquare } from "lucide-react";
import { useRouter } from "../../context/routerStore";

export default function ProjectNavigation({
  prevProject,
  nextProject,
  accentColor,
}) {
  const { navigate } = useRouter();

  return (
    <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-14 sm:py-16">
      <div className="container-studio space-y-10">
        {/* Compact Customer CTA */}
        <div className="flex flex-col justify-between gap-6 rounded-[var(--radius-card)] border border-[var(--border-subtle)] bg-[var(--bg-card)] p-6 sm:flex-row sm:items-center sm:p-8">
          <div className="space-y-1.5">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]">
              Interested in building something similar?
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              Let&apos;s discuss your project requirements and the cleanest path to launch.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/#contact")}
            className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-[10px] bg-[var(--text-primary)] px-5 text-sm font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <MessageSquare size={15} />
            <span>Let&apos;s discuss your project</span>
          </button>
        </div>

        {/* Previous & Next Project Controls */}
        <nav
          aria-label="Project pagination"
          className="grid gap-4 sm:grid-cols-2"
        >
          <button
            type="button"
            onClick={() => navigate(`/work/${prevProject.slug}`)}
            className="group studio-card flex items-center gap-3.5 p-4 sm:p-5 text-left transition-colors hover:border-[var(--border-strong)]"
          >
            <ArrowLeft
              size={18}
              className="shrink-0 text-[var(--text-muted)] transition-transform group-hover:-translate-x-0.5 group-hover:text-[var(--text-primary)]"
            />
            <div className="min-w-0">
              <div className="text-xs font-medium text-[var(--text-muted)]">
                Previous Project
              </div>
              <div className="font-display mt-0.5 truncate text-base font-semibold text-[var(--text-primary)]">
                {prevProject.name}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => navigate(`/work/${nextProject.slug}`)}
            className="group studio-card flex items-center justify-end gap-3.5 p-4 sm:p-5 text-right transition-colors hover:border-[var(--border-strong)]"
          >
            <div className="min-w-0">
              <div
                className="text-xs font-medium"
                style={{ color: accentColor }}
              >
                Next Project
              </div>
              <div className="font-display mt-0.5 truncate text-base font-semibold text-[var(--text-primary)]">
                {nextProject.name}
              </div>
            </div>
            <ArrowRight
              size={18}
              className="shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--text-primary)]"
            />
          </button>
        </nav>
      </div>
    </div>
  );
}
