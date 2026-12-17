import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";

export default function HeroMediaViewer({
  projectName,
  fallbackImage,
  gallery = [],
  autoAdvanceMs = null,
  accentColor,
}) {
  const prefersReduced = useReducedMotion();
  const hasMultipleScreens = gallery.length > 1;
  const hasAutoPlay = Boolean(autoAdvanceMs) && hasMultipleScreens;

  const [activeIndex, setActiveIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(hasAutoPlay);
  const [isHovered, setIsHovered] = useState(false);

  const total = gallery.length;
  const safeIndex = activeIndex < total ? activeIndex : 0;

  useEffect(() => {
    if (
      !hasAutoPlay ||
      !isPlaying ||
      isHovered ||
      prefersReduced ||
      total <= 1
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % total);
    }, autoAdvanceMs);

    return () => window.clearInterval(timer);
  }, [hasAutoPlay, isPlaying, isHovered, prefersReduced, total, autoAdvanceMs]);

  if (!hasMultipleScreens) {
    return (
      <div className="overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-card)]">
        <img
          src={gallery[0]?.src || fallbackImage}
          alt={`${projectName} preview`}
          className="aspect-[16/10] w-full object-cover object-top"
        />
      </div>
    );
  }

  const current = gallery[safeIndex] || gallery[0];

  const handlePrev = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setIsPlaying(false);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  return (
    <div
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      className="overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-card)]"
    >
      <div className="relative aspect-[16/9] w-full overflow-hidden bg-[var(--bg-elevated)]">
        <AnimatePresence mode="wait" initial={false}>
          <motion.img
            key={current.src}
            src={current.src}
            alt={`${projectName} — ${current.title}`}
            initial={prefersReduced ? { opacity: 1 } : { opacity: 0.3 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? { opacity: 1 } : { opacity: 0.3 }}
            transition={{ duration: prefersReduced ? 0.01 : 0.16 }}
            className="h-full w-full object-contain"
          />
        </AnimatePresence>
      </div>

      {/* Page Controls Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2.5 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-2.5 sm:px-4">
        <div className="min-w-0 flex-1 flex items-center gap-2">
          <span
            className="h-2 w-2 shrink-0 rounded-full"
            style={{ backgroundColor: accentColor }}
            aria-hidden="true"
          />
          <span className="truncate text-xs sm:text-sm font-medium text-[var(--text-primary)]">
            {current.title}
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
          <span
            className="tabular-nums text-xs font-medium text-[var(--text-secondary)]"
            aria-live="polite"
          >
            <span className="font-semibold text-[var(--text-primary)]">
              {String(safeIndex + 1).padStart(2, "0")}
            </span>
            <span className="mx-0.5 text-[var(--text-muted)]">{" / "}</span>
            <span>{String(total).padStart(2, "0")}</span>
          </span>

          {hasAutoPlay && (
            <button
              type="button"
              onClick={() => setIsPlaying((v) => !v)}
              aria-label={isPlaying ? "Pause page slideshow" : "Play 1s page slideshow"}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
            >
              {isPlaying ? <Pause size={13} /> : <Play size={13} />}
            </button>
          )}

          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous hero page"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <ArrowLeft size={14} />
          </button>

          <button
            type="button"
            onClick={handleNext}
            aria-label="Next hero page"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </div>
  );
}
