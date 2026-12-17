import { ArrowLeft, ArrowUpRight, Layers, Smartphone } from "lucide-react";
import { allCaseStudies } from "../data/portfolioData";
import { projectExplorerData } from "../data/projectExplorerData";
import { useRouter } from "../context/routerStore";
import { useTheme } from "../context/themeStore";
import HeroMediaViewer from "./explorer/HeroMediaViewer";
import OverviewTab from "./explorer/OverviewTab";
import ProjectNavigation from "./explorer/ProjectNavigation";

export default function ProjectCaseStudy({ slug }) {
  const { navigate } = useRouter();
  const { theme } = useTheme();

  const projectIndex = allCaseStudies.findIndex((p) => p.slug === slug);
  const project = allCaseStudies[projectIndex];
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

  const accentColor =
    theme === "light"
      ? explorer?.accent?.light || "var(--accent)"
      : explorer?.accent?.dark || "var(--accent)";

  const heroImageSrc =
    project.image || explorer?.tourGallery?.[0]?.src || null;

  return (
    <main className="bg-[var(--bg-main)] text-[var(--text-primary)]">
      {/* Compact Product Hero */}
      <header className="border-b border-[var(--border-subtle)] pt-6 pb-12 sm:pt-10 sm:pb-14">
        <div className="container-studio space-y-8">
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

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-5 space-y-4">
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

              {project.liveUrl && (
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[var(--text-primary)] px-5 text-sm font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
                  >
                    <span>Live Website</span>
                    <ArrowUpRight size={15} />
                  </a>
                </div>
              )}
            </div>

            <div className="min-w-0 lg:col-span-7">
              {heroImageSrc ? (
                <HeroMediaViewer
                  key={`hero-media-${slug}`}
                  projectName={project.name}
                  fallbackImage={heroImageSrc}
                  gallery={explorer?.tourGallery || []}
                  autoAdvanceMs={explorer?.autoAdvanceMs || null}
                  accentColor={accentColor}
                />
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

      {/* Product Overview & Technologies Used */}
      <section className="py-12 sm:py-16">
        <div className="container-studio space-y-12">
          <OverviewTab explorer={explorer} accentColor={accentColor} />

          {/* Technologies Used to Build This Project */}
          <div className="grid gap-10 border-t border-[var(--border-subtle)] pt-12 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center gap-2">
                <Layers size={18} style={{ color: accentColor }} />
                <h2 className="font-display text-2xl sm:text-[1.75rem] font-bold text-[var(--text-primary)]">
                  Technologies Used
                </h2>
              </div>

              {project.architecture && (
                <p className="text-base leading-7 text-[var(--text-secondary)]">
                  {project.architecture}
                </p>
              )}

              {project.techStack?.length > 0 && (
                <div className="flex flex-wrap gap-2.5 pt-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-1.5 text-sm font-medium text-[var(--text-primary)]"
                    >
                      <span
                        aria-hidden="true"
                        className="h-1.5 w-1.5 rounded-full"
                        style={{ backgroundColor: accentColor }}
                      />
                      {tech}
                    </span>
                  ))}
                </div>
              )}
            </div>

            {project.contribution?.length > 0 && (
              <div className="lg:col-span-6 space-y-4 lg:border-l lg:border-[var(--border-subtle)] lg:pl-10">
                <h2 className="font-display text-2xl sm:text-[1.75rem] font-bold text-[var(--text-primary)]">
                  What Was Built
                </h2>
                <ul className="space-y-3 text-base leading-7 text-[var(--text-secondary)]">
                  {(Array.isArray(project.contribution)
                    ? project.contribution
                    : [project.contribution]
                  ).map((item, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <span
                        aria-hidden="true"
                        className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: accentColor }}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Compact Contact CTA & Prev/Next Project Navigation */}
      <ProjectNavigation
        prevProject={prevProject}
        nextProject={nextProject}
        accentColor={accentColor}
      />
    </main>
  );
}
