import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Layers,
  Maximize2,
  Pause,
  Play,
  Smartphone,
  X,
} from "lucide-react";

export default function ProductTourTab({
  projectName,
  gallery = [],
  autoAdvanceMs = null,
  accentColor,
  onGoToArchitecture,
}) {
  const prefersReduced = useReducedMotion();
  const [activeIndex, setActiveIndex] = useState(0);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isPlaying, setIsPlaying] = useState(
    Boolean(autoAdvanceMs) && gallery.length > 1
  );
  const [isHovered, setIsHovered] = useState(false);
  const touchStartRef = useRef(null);

  useEffect(() => {
    if (
      !autoAdvanceMs ||
      !isPlaying ||
      isHovered ||
      isFullscreen ||
      prefersReduced ||
      gallery.length <= 1
    ) {
      return undefined;
    }

    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % gallery.length);
    }, autoAdvanceMs);

    return () => window.clearInterval(timer);
  }, [autoAdvanceMs, isPlaying, isHovered, isFullscreen, prefersReduced, gallery.length]);

  useEffect(() => {
    if (!isFullscreen) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setIsFullscreen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [isFullscreen]);

  if (!gallery || gallery.length === 0) {
    return (
      <div className="studio-card p-8 sm:p-10 text-center space-y-5">
        <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)]">
          <Smartphone size={20} style={{ color: accentColor }} />
        </div>
        <div className="mx-auto max-w-lg space-y-2">
          <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
            Interactive mobile flow available
          </h2>
          <p className="text-base leading-7 text-[var(--text-secondary)]">
            {projectName} is a native mobile utility without full web captures included here. Explore the interactive device journey and screen synchronization inside the Architecture tab.
          </p>
        </div>
        {onGoToArchitecture && (
          <button
            type="button"
            onClick={onGoToArchitecture}
            className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[var(--text-primary)] px-5 text-sm font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90"
          >
            <Layers size={16} />
            <span>Explore Mobile Workflow</span>
          </button>
        )}
      </div>
    );
  }

  const total = gallery.length;
  const safeIndex = activeIndex < total ? activeIndex : 0;
  const current = gallery[safeIndex] || gallery[0];

  const handlePrev = () => {
    if (total <= 1) return;
    setIsPlaying(false);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    if (total <= 1) return;
    setIsPlaying(false);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) handleNext();
      else handlePrev();
    }
  };

  const handleKeyDown = (e) => {
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    }
  };

  return (
    <div
      className="space-y-6 outline-none"
      tabIndex={0}
      onKeyDown={handleKeyDown}
      aria-label={`${projectName} screenshot gallery`}
    >
      {/* Large Single Focused Stage */}
      <div
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="studio-card touch-pan-y overflow-hidden"
      >
        {/* Screenshot Surface — preserves genuine app screen colors */}
        <div className="relative flex aspect-[16/9] w-full items-center justify-center bg-[#08090B]">
          <AnimatePresence mode="wait" initial={false}>
            <motion.img
              key={current.src}
              src={current.src}
              alt={`${projectName} — ${current.title}`}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0.25 }}
              animate={{ opacity: 1 }}
              exit={prefersReduced ? { opacity: 1 } : { opacity: 0.25 }}
              transition={{ duration: prefersReduced ? 0.01 : 0.16 }}
              className="h-full w-full object-contain"
            />
          </AnimatePresence>

          <button
            type="button"
            onClick={() => setIsFullscreen(true)}
            aria-label="Open screenshot fullscreen preview"
            className="absolute right-3 top-3 inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-black/70 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-md transition-colors hover:border-white/35 hover:bg-black/85 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <Maximize2 size={13} />
            <span className="hidden sm:inline">Preview</span>
          </button>
        </div>

        {/* Caption & Gallery Controls Footer */}
        <div className="flex flex-col gap-4 border-t border-[var(--border-subtle)] bg-[var(--bg-card)] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
          <div className="space-y-1">
            <h2 className="font-display text-lg sm:text-xl font-semibold text-[var(--text-primary)]">
              {current.title}
            </h2>
            <p className="text-sm sm:text-base text-[var(--text-secondary)]">
              {current.description}
            </p>
          </div>

          <div className="flex shrink-0 items-center justify-between gap-4 sm:justify-end">
            <span
              className="tabular-nums text-sm font-medium text-[var(--text-secondary)]"
              aria-live="polite"
            >
              <span className="font-semibold text-[var(--text-primary)]">
                {String(safeIndex + 1).padStart(2, "0")}
              </span>
              <span className="mx-1 text-[var(--text-muted)]">{" / "}</span>
              <span>{String(total).padStart(2, "0")}</span>
            </span>

            {total > 1 && (
              <div className="flex items-center gap-2">
                {autoAdvanceMs && (
                  <button
                    type="button"
                    onClick={() => setIsPlaying((v) => !v)}
                    aria-label={isPlaying ? "Pause tour slideshow" : "Play tour slideshow"}
                    className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    {isPlaying ? <Pause size={15} /> : <Play size={15} />}
                  </button>
                )}
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous screenshot"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next screenshot"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Screen Selector Pills when multiple screenshots exist */}
      {total > 1 && (
        <div
          className="flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Choose screenshot"
        >
          {gallery.map((item, idx) => {
            const active = idx === safeIndex;
            return (
              <button
                key={item.src}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => {
                  setIsPlaying(false);
                  setActiveIndex(idx);
                }}
                className={`rounded-full border px-3.5 py-1.5 text-xs sm:text-sm font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] ${
                  active
                    ? "bg-[var(--bg-card)] text-[var(--text-primary)]"
                    : "border-[var(--border-subtle)] bg-transparent text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                }`}
                style={active ? { borderColor: accentColor } : undefined}
              >
                {item.title}
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox Fullscreen Preview */}
      {isFullscreen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${projectName} — ${current.title}`}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/92 p-4 backdrop-blur-md sm:p-8"
        >
          <div className="flex items-center justify-between gap-4 text-white">
            <div>
              <p className="text-xs uppercase tracking-wider text-zinc-400">
                {projectName} · {safeIndex + 1} / {total}
              </p>
              <h3 className="text-base sm:text-lg font-semibold">
                {current.title}
              </h3>
            </div>

            <button
              type="button"
              onClick={() => setIsFullscreen(false)}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs sm:text-sm font-medium text-white hover:bg-white/20"
            >
              <X size={15} />
              <span>Close</span>
            </button>
          </div>

          <div className="my-4 flex flex-1 items-center justify-center overflow-hidden">
            <img
              src={current.src}
              alt={`${projectName} — ${current.title}`}
              className="max-h-full max-w-full rounded-[12px] object-contain"
            />
          </div>

          <div className="flex items-center justify-between gap-4 text-sm text-zinc-300">
            <p className="max-w-2xl">{current.description}</p>
            {total > 1 && (
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  aria-label="Previous screenshot"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
                >
                  <ArrowLeft size={16} />
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  aria-label="Next screenshot"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white hover:bg-white/20"
                >
                  <ArrowRight size={16} />
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
