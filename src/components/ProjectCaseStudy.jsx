import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowUpRight, Smartphone } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { allCaseStudies } from "../data/portfolioData";
import { projectArchitectures } from "../data/projectArchitectures";
import { projectExplorerData } from "../data/projectExplorerData";
import { useRouter } from "../context/routerStore";
import { useTheme } from "../context/themeStore";
import ExplorerTabs from "./explorer/ExplorerTabs";
import OverviewTab from "./explorer/OverviewTab";
import ProductTourTab from "./explorer/ProductTourTab";
import EngineeringTab from "./explorer/EngineeringTab";
import ProjectNavigation from "./explorer/ProjectNavigation";
import InsideTheProduct from "./architecture/InsideTheProduct";

const EXPLORER_TABS = [
  { id: "overview", label: "Overview" },
  { id: "tour", label: "Product Tour" },
  { id: "architecture", label: "Architecture" },
  { id: "engineering", label: "Engineering" },
];

const TAB_ALIASES = {
  overview: "overview",
  tour: "tour",
  "product-tour": "tour",
  producttour: "tour",
  architecture: "architecture",
  engineering: "engineering",
};

function resolveActiveTab(search, hash) {
  const params = new URLSearchParams(search || "");
  const queryTab = (params.get("tab") || "").toLowerCase();
  if (TAB_ALIASES[queryTab]) return TAB_ALIASES[queryTab];

  const cleanHash = (hash || "").replace(/^#/, "").toLowerCase();
  if (TAB_ALIASES[cleanHash]) return TAB_ALIASES[cleanHash];

  return "overview";
}

export default function ProjectCaseStudy({ slug }) {
  const { search, hash, navigate } = useRouter();
  const { theme } = useTheme();
  const prefersReduced = useReducedMotion();

  const projectIndex = allCaseStudies.findIndex((p) => p.slug === slug);
  const project = allCaseStudies[projectIndex];
  const architecture = projectArchitectures[slug];
  const explorer = projectExplorerData[slug];

  if (!project) {
    return (
      <main className="bg-[var(--bg-main)] py-20 text-[var(--text-primary)]">
        <div className="container-studio text-center space-y-6">
          <h1 className="font-display text-3xl font-bold">Project not found</h1>
          <button
            type="button"
            onClick={() => navigate("/work")}
            className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[var(--text-primary)] px-5 text-sm font-semibold text-[var(--bg-main)]"
          >
            <ArrowLeft size={16} />
            <span>Back to All Work</span>
          </button>
        </div>
      </main>
    );
  }

  const prevProject =
    allCaseStudies[(projectIndex - 1 + allCaseStudies.length) % allCaseStudies.length];
  const nextProject = allCaseStudies[(projectIndex + 1) % allCaseStudies.length];

  const activeTab = resolveActiveTab(search, hash);
  const accentColor =
    theme === "light"
      ? explorer?.accent?.light || "var(--accent)"
      : explorer?.accent?.dark || "var(--accent)";

  const handleTabChange = (nextTabId) => {
    const targetUrl =
      nextTabId === "overview"
        ? `/work/${slug}`
        : `/work/${slug}?tab=${nextTabId}`;
    navigate(targetUrl, { replace: true, preserveScroll: true });
  };

  const heroImageSrc =
    project.image || explorer?.tourGallery?.[0]?.src || null;

  return (
    <main className="bg-[var(--bg-main)] text-[var(--text-primary)]">
      {/* Compact Product Explorer Hero */}
      <header className="pt-6 pb-10 sm:pt-10 sm:pb-12">
        <div className="container-studio space-y-8">
          {/* Compact Back Navigation */}
          <div>
            <button
              type="button"
              onClick={() => navigate("/work")}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              <ArrowLeft size={15} />
              <span>Back to All Work</span>
            </button>
          </div>

          {/* Balanced Two-Column Intro */}
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5 space-y-4">
              <p
                className="text-sm font-semibold"
                style={{ color: accentColor }}
              >
                {project.category}
              </p>

              <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.25rem] lg:leading-[1.06]">
                {project.name}
              </h1>

              {explorer?.headline && (
                <p className="font-display text-2xl sm:text-[1.75rem] font-semibold text-[var(--text-primary)] leading-snug">
                  {explorer.headline}
                </p>
              )}

              <p className="text-base sm:text-lg leading-7 text-[var(--text-secondary)]">
                {explorer?.heroDescription || project.shortDescription}
              </p>

              {(project.liveUrl || project.githubUrl) && (
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[var(--text-primary)] px-5 text-sm font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      <span>Live Website</span>
                      <ArrowUpRight size={15} />
                    </a>
                  )}

                  {project.githubUrl && (
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                    >
                      <FaGithub size={16} />
                      <span>Source Code</span>
                    </a>
                  )}
                </div>
              )}
            </div>

            {/* Right Product Visual */}
            <div className="lg:col-span-7">
              {heroImageSrc ? (
                <div className="overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[#08090B]">
                  <img
                    src={heroImageSrc}
                    alt={`${project.name} preview`}
                    className="aspect-[16/10] w-full object-cover object-top"
                  />
                </div>
              ) : (
                <div className="studio-card flex aspect-[16/10] w-full flex-col justify-between p-6 sm:p-8 bg-[var(--bg-elevated)]">
                  <div className="flex items-center justify-between">
                    <span
                      className="inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-wider"
                      style={{ color: accentColor }}
                    >
                      <Smartphone size={15} />
                      Native Mobile Product
                    </span>
                    <span className="text-xs text-[var(--text-muted)]">
                      {project.techStack?.slice(0, 3).join(" · ")}
                    </span>
                  </div>

                  <div className="space-y-2">
                    <p className="font-display text-2xl font-bold text-[var(--text-primary)]">
                      {project.name}
                    </p>
                    <p className="max-w-lg text-sm sm:text-base text-[var(--text-secondary)]">
                      {project.solution}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {project.features?.slice(0, 3).map((feat, idx) => (
                      <span
                        key={idx}
                        className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]"
                      >
                        {feat}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </header>

      {/* Persistent Four-Tab Navigation Bar */}
      <ExplorerTabs
        tabs={EXPLORER_TABS}
        activeTab={activeTab}
        onChangeTab={handleTabChange}
        accentColor={accentColor}
      />

      {/* Selected Tab Content Only */}
      <section className="py-10 sm:py-14">
        <div className="container-studio">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div
              key={`${slug}-${activeTab}`}
              id={`explorer-panel-${activeTab}`}
              role="tabpanel"
              aria-labelledby={`explorer-tab-${activeTab}`}
              initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? { opacity: 1 } : { opacity: 0, y: -6 }}
              transition={{ duration: prefersReduced ? 0.01 : 0.2 }}
            >
              {activeTab === "overview" && (
                <OverviewTab explorer={explorer} accentColor={accentColor} />
              )}

              {activeTab === "tour" && (
                <ProductTourTab
                  projectName={project.name}
                  gallery={explorer?.tourGallery || []}
                  accentColor={accentColor}
                  onGoToArchitecture={() => handleTabChange("architecture")}
                />
              )}

              {activeTab === "architecture" && architecture && (
                <InsideTheProduct
                  key={`viz-${slug}`}
                  architecture={architecture}
                  projectName={project.name}
                  accentColor={accentColor}
                />
              )}

              {activeTab === "engineering" && (
                <EngineeringTab
                  project={project}
                  decisions={architecture?.engineeringDecisions || []}
                  accentColor={accentColor}
                />
              )}
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* Bottom Compact Contact CTA & Prev/Next Project Switcher */}
      <ProjectNavigation
        prevProject={prevProject}
        nextProject={nextProject}
        accentColor={accentColor}
      />
    </main>
  );
}
