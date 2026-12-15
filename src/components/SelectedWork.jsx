import { useRef, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { projects } from "../data/portfolioData";
import { useRouter } from "../context/routerStore";

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 32 : -32,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction > 0 ? -32 : 32,
    opacity: 0,
  }),
};

export default function SelectedWork() {
  const { navigate } = useRouter();
  const prefersReduced = useReducedMotion();

  const [[activeIndex, direction], setSlide] = useState([0, 0]);
  const touchStartRef = useRef(null);

  const total = projects.length;
  const activeProject = projects[activeIndex] || projects[0];

  const goToSlide = (nextIndex, explicitDirection) => {
    const normalized = ((nextIndex % total) + total) % total;
    if (normalized === activeIndex) return;
    const dir =
      typeof explicitDirection === "number"
        ? explicitDirection
        : normalized > activeIndex
        ? 1
        : -1;
    setSlide([normalized, dir]);
  };

  const handlePrev = () => {
    goToSlide(activeIndex - 1, -1);
  };

  const handleNext = () => {
    goToSlide(activeIndex + 1, 1);
  };

  const handleKeyDown = (e) => {
    if (e.target.closest("input, textarea, select")) return;
    if (e.key === "ArrowLeft") {
      e.preventDefault();
      handlePrev();
    } else if (e.key === "ArrowRight") {
      e.preventDefault();
      handleNext();
    } else if (e.key === "Home") {
      e.preventDefault();
      goToSlide(0, -1);
    } else if (e.key === "End") {
      e.preventDefault();
      goToSlide(total - 1, 1);
    }
  };

  const handleTouchStart = (e) => {
    if (e.touches.length !== 1) return;
    touchStartRef.current = {
      x: e.touches[0].clientX,
      y: e.touches[0].clientY,
    };
  };

  const handleTouchEnd = (e) => {
    if (!touchStartRef.current || e.changedTouches.length !== 1) return;
    const dx = e.changedTouches[0].clientX - touchStartRef.current.x;
    const dy = e.changedTouches[0].clientY - touchStartRef.current.y;
    touchStartRef.current = null;

    // Trigger only on intentional horizontal swipe so vertical scrolling never stalls
    if (Math.abs(dx) > 44 && Math.abs(dx) > Math.abs(dy) * 1.25) {
      if (dx < 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
  };

  const formattedCurrent = String(activeIndex + 1).padStart(2, "0");
  const formattedTotal = String(total).padStart(2, "0");

  return (
    <section
      id="work"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 lg:py-24"
    >
      <div className="container-studio">
        {/* Section Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-medium text-[var(--accent)]">
              Selected Work
            </p>
            <h2 className="font-display mt-3 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Ideas turned into real products.
            </h2>
            <p className="mt-4 text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
              A selection of platforms and applications built to solve practical
              problems.
            </p>
          </div>

          <button
            type="button"
            onClick={() => navigate("/work")}
            className="inline-flex w-fit items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
          >
            View All Work
            <ArrowRight size={15} />
          </button>
        </div>

        {/* Interactive Project Carousel */}
        <div
          role="region"
          aria-roledescription="carousel"
          aria-label="Featured projects"
          tabIndex={0}
          onKeyDown={handleKeyDown}
          className="mt-12 outline-none"
        >
          <div
            onTouchStart={handleTouchStart}
            onTouchEnd={handleTouchEnd}
            className="studio-card touch-pan-y overflow-hidden p-6 sm:p-8 lg:p-10"
          >
            <AnimatePresence mode="wait" initial={false} custom={direction}>
              <motion.article
                key={activeProject.slug}
                custom={direction}
                variants={prefersReduced ? undefined : slideVariants}
                initial={prefersReduced ? { opacity: 1 } : "enter"}
                animate={prefersReduced ? { opacity: 1 } : "center"}
                exit={prefersReduced ? { opacity: 1 } : "exit"}
                transition={
                  prefersReduced
                    ? { duration: 0.01 }
                    : { duration: 0.26, ease: [0.22, 1, 0.36, 1] }
                }
                aria-label={`${activeIndex + 1} of ${total}: ${activeProject.name}`}
                className="grid items-center gap-7 lg:grid-cols-12 lg:gap-10"
              >
                {/* Project Information (Below screenshot on mobile, left on desktop) */}
                <div className="order-2 flex flex-col justify-center lg:order-1 lg:col-span-5 lg:min-h-[300px]">
                  <p className="text-sm font-medium text-[var(--accent)]">
                    {activeProject.category}
                  </p>

                  <h3 className="font-display mt-3 text-2xl font-bold text-[var(--text-primary)] sm:text-3xl lg:text-4xl">
                    {activeProject.name}
                  </h3>

                  <p className="mt-4 min-h-[5.25rem] text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
                    {activeProject.shortDescription}
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <button
                      type="button"
                      onClick={() => navigate(`/work/${activeProject.slug}`)}
                      className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[var(--text-primary)] px-5 text-sm font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90"
                    >
                      Explore Project
                      <ArrowRight size={15} />
                    </button>

                    {activeProject.liveUrl && (
                      <a
                        href={activeProject.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex h-11 items-center gap-1.5 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-secondary)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                      >
                        Live Website
                        <ArrowUpRight size={15} />
                      </a>
                    )}
                  </div>
                </div>

                {/* Product Screenshot (Top on mobile, right on desktop) */}
                <div className="order-1 lg:order-2 lg:col-span-7">
                  <button
                    type="button"
                    onClick={() => navigate(`/work/${activeProject.slug}`)}
                    aria-label={`Explore ${activeProject.name}`}
                    className="block w-full overflow-hidden rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-main)] text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <img
                      src={activeProject.image}
                      alt={`${activeProject.name} interface preview`}
                      className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 hover:scale-[1.015]"
                    />
                  </button>
                </div>
              </motion.article>
            </AnimatePresence>
          </div>

          {/* Carousel Controls Bar Below Card */}
          <div className="mt-6 flex items-center justify-between gap-4">
            {/* Project Counter */}
            <div
              className="tabular-nums text-sm font-medium text-[var(--text-secondary)]"
              aria-live="polite"
            >
              <span className="font-semibold text-[var(--text-primary)]">
                {formattedCurrent}
              </span>
              <span className="mx-1.5 text-[var(--text-muted)]">{" / "}</span>
              <span>{formattedTotal}</span>
            </div>

            {/* Clickable Pagination Indicators */}
            <div
              className="flex items-center gap-1.5"
              role="tablist"
              aria-label="Choose featured project"
            >
              {projects.map((project, index) => {
                const isActive = index === activeIndex;
                return (
                  <button
                    key={project.slug}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-label={`Show ${project.name} (${index + 1} of ${total})`}
                    onClick={() => goToSlide(index)}
                    className="group flex h-8 items-center px-1 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)] rounded-full"
                  >
                    <span
                      className={`block h-2 rounded-full transition-all duration-300 ${
                        isActive
                          ? "w-7 bg-[var(--accent)]"
                          : "w-2 bg-[var(--border-strong)] group-hover:bg-[var(--text-secondary)]"
                      }`}
                    />
                  </button>
                );
              })}
            </div>

            {/* Circular Previous & Next Navigation Arrows */}
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={handlePrev}
                aria-label="Previous project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <ArrowLeft size={16} />
              </button>

              <button
                type="button"
                onClick={handleNext}
                aria-label="Next project"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                <ArrowRight size={16} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
