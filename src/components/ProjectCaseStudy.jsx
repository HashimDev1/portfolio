import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Layers,
  MessageSquare,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { allCaseStudies } from "../data/portfolioData";
import { projectArchitectures } from "../data/projectArchitectures";
import { useRouter } from "../context/routerStore";
import InsideTheProduct from "./architecture/InsideTheProduct";
import EngineeringDecisions from "./architecture/EngineeringDecisions";

export default function ProjectCaseStudy({ slug }) {
  const { navigate } = useRouter();
  const projectIndex = allCaseStudies.findIndex((p) => p.slug === slug);
  const project = allCaseStudies[projectIndex];
  const architecture = projectArchitectures[slug];

  const [activeImage, setActiveImage] = useState(0);
  const [showAllDetails, setShowAllDetails] = useState(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "auto" });
  }, [slug]);

  if (!project) {
    return (
      <main className="min-h-screen bg-[#050505] pt-32 pb-24">
        <div className="container-studio text-center space-y-6">
          <h1 className="text-3xl font-semibold text-[#F5F5F5]">Project not found</h1>
          <button
            type="button"
            onClick={() => navigate("/work")}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#050505] hover:bg-[#E4E4E7] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>View all projects</span>
          </button>
        </div>
      </main>
    );
  }

  const prevProject =
    allCaseStudies[(projectIndex - 1 + allCaseStudies.length) % allCaseStudies.length];
  const nextProject = allCaseStudies[(projectIndex + 1) % allCaseStudies.length];
  const gallery =
    project.gallery?.length > 0
      ? project.gallery
      : [{ src: project.image, label: project.name }];
  const currentImg = gallery[activeImage] || gallery[0];

  return (
    <main className="min-h-screen bg-[#050505] text-[#F5F5F5] pt-28 sm:pt-32 pb-24">
      <article className="container-studio space-y-16 sm:space-y-20">
        {/* Top Back Navigation */}
        <div>
          <button
            type="button"
            onClick={() => navigate("/work")}
            className="inline-flex items-center gap-2 text-sm text-[#A1A1AA] hover:text-white transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to all work</span>
          </button>
        </div>

        {/* 1. Product Introduction */}
        <header className="space-y-6 max-w-4xl">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center rounded-full border border-[#242424] bg-[#0A0A0A] px-3 py-1 text-xs font-medium text-[#38BDF8]">
              {project.category}
            </span>
            {architecture?.summary?.eyebrow && (
              <span className="text-xs font-medium text-[#A1A1AA]">
                {architecture.summary.eyebrow}
              </span>
            )}
          </div>

          <h1 className="text-3xl sm:text-5xl font-semibold tracking-tight text-[#F5F5F5] leading-[1.12]">
            {project.name}
          </h1>

          <p className="text-lg sm:text-xl text-[#D4D4D8] leading-relaxed">
            {project.overview || project.shortDescription || project.subtitle}
          </p>

          {architecture?.summary && (
            <div className="grid gap-3 pt-2 sm:grid-cols-3">
              <div className="rounded-[16px] border border-[#242424] bg-[#0A0A0A] p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
                  Core Problem
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                  {architecture.summary.problem}
                </p>
              </div>
              <div className="rounded-[16px] border border-[#242424] bg-[#0A0A0A] p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                  User Interaction
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                  {architecture.summary.interaction}
                </p>
              </div>
              <div className="rounded-[16px] border border-[#242424] bg-[#0A0A0A] p-4">
                <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B5CF6]">
                  Key Engineering Angle
                </div>
                <p className="mt-1.5 text-xs sm:text-sm text-[#D4D4D8] leading-relaxed">
                  {architecture.summary.technicalHighlight}
                </p>
              </div>
            </div>
          )}
        </header>

        {/* 2. Actual Product Showcase */}
        <section aria-label="Product showcase" className="space-y-4">
          <div className="overflow-hidden rounded-[20px] border border-[#242424] bg-[#0A0A0A]">
            <div className="relative aspect-[16/9] w-full bg-[#08090B] flex items-center justify-center">
              <img
                src={currentImg.src}
                alt={`${project.name} — ${currentImg.label || "Product preview"}`}
                className="h-full w-full object-contain"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#242424] bg-[#0A0A0A] px-5 py-3">
              <div className="space-y-0.5">
                <div className="text-xs sm:text-sm font-medium text-[#D4D4D8]">
                  {currentImg.label || project.name}
                </div>
                {currentImg.caption && (
                  <p className="text-xs text-[#71717A]">{currentImg.caption}</p>
                )}
              </div>
              {gallery.length > 1 && (
                <span className="text-xs text-[#71717A]">
                  Screen {activeImage + 1} of {gallery.length}
                </span>
              )}
            </div>
          </div>

          {gallery.length > 1 && (
            <div className="flex flex-wrap gap-2.5">
              {gallery.map((item, idx) => (
                <button
                  key={`${item.src}-${idx}`}
                  type="button"
                  onClick={() => setActiveImage(idx)}
                  aria-pressed={idx === activeImage}
                  className={`rounded-full border px-3.5 py-1.5 text-xs font-medium transition-colors ${
                    idx === activeImage
                      ? "border-[#38BDF8] bg-[#38BDF8]/12 text-[#7DD3FC]"
                      : "border-[#242424] bg-[#0A0A0A] text-[#A1A1AA] hover:border-[#3F3F46] hover:text-white"
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          )}
        </section>

        {/* 3. Problem and Solution */}
        <section
          aria-labelledby="problem-solution-heading"
          className="space-y-6"
        >
          <h2
            id="problem-solution-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F5]"
          >
            Problem & Product Solution
          </h2>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-[18px] border border-[#242424] bg-[#0A0A0A] p-6 space-y-3">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#71717A]">
                Business Challenge
              </span>
              <p className="text-sm sm:text-base leading-relaxed text-[#D4D4D8]">
                {project.challenge}
              </p>
            </div>

            <div className="rounded-[18px] border border-[#242424] bg-[#0A0A0A] p-6 space-y-3">
              <span className="inline-block text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                Implemented Solution
              </span>
              <p className="text-sm sm:text-base leading-relaxed text-[#D4D4D8]">
                {project.solution}
              </p>
            </div>
          </div>
        </section>

        {/* 4. Inside the Product Interactive Visualization */}
        {architecture && (
          <InsideTheProduct
            key={`viz-${slug}`}
            architecture={architecture}
            projectName={project.name}
          />
        )}

        {/* 5. Behind the Engineering */}
        {architecture?.engineeringDecisions && (
          <EngineeringDecisions
            key={`dec-${slug}`}
            decisions={architecture.engineeringDecisions}
          />
        )}

        {/* 6. Compact Technology & Capability Overview */}
        <section
          aria-labelledby="tech-overview-heading"
          className="rounded-[20px] border border-[#242424] bg-[#0A0A0A] p-6 sm:p-8 space-y-6"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <Layers className="w-5 h-5 text-[#38BDF8]" />
              <h2
                id="tech-overview-heading"
                className="text-xl sm:text-2xl font-semibold text-[#F5F5F5]"
              >
                Stack, Contribution & Verified Scope
              </h2>
            </div>

            <button
              type="button"
              onClick={() => setShowAllDetails((prev) => !prev)}
              aria-expanded={showAllDetails}
              className="inline-flex items-center gap-1.5 self-start sm:self-auto rounded-full border border-[#262B38] bg-[#11151E] px-4 py-1.5 text-xs font-medium text-[#D4D4D8] hover:border-[#38BDF8]/60 hover:text-white transition-colors"
            >
              <span>
                {showAllDetails
                  ? "Hide detailed scope"
                  : "View benefits & feature checklist"}
              </span>
              {showAllDetails ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>
          </div>

          {/* Always-visible compact stack + role summary */}
          <div className="grid gap-6 lg:grid-cols-12 items-start">
            <div className="lg:col-span-5 space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
                My Contribution
              </div>
              {Array.isArray(project.contribution) ? (
                <ul className="space-y-2 text-sm leading-relaxed text-[#D4D4D8]">
                  {project.contribution.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#38BDF8] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="text-sm leading-relaxed text-[#D4D4D8]">
                  {project.contribution}
                </p>
              )}
            </div>

            <div className="lg:col-span-7 space-y-2.5">
              <div className="text-xs font-semibold uppercase tracking-wider text-[#71717A]">
                Technology Overview
              </div>
              <div className="flex flex-wrap gap-2">
                {project.techStack?.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[#242424] bg-[#050505] px-3 py-1 text-xs font-medium text-[#D4D4D8]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          {/* Progressive Disclosure: Customer Benefits & Verified Features */}
          {showAllDetails && (
            <div className="grid gap-6 border-t border-white/[0.06] pt-6 md:grid-cols-2">
              {project.customerBenefits?.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#22C55E]">
                    Customer Outcomes
                  </h3>
                  <ul className="space-y-2.5">
                    {project.customerBenefits.map((benefit, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 text-[#22C55E] shrink-0" />
                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {project.features?.length > 0 && (
                <div className="space-y-3">
                  <h3 className="text-xs font-semibold uppercase tracking-wider text-[#38BDF8]">
                    Verified Features
                  </h3>
                  <ul className="space-y-2.5">
                    {project.features.map((feat, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm text-[#A1A1AA]"
                      >
                        <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#38BDF8] shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </section>

        {/* 7. Live Demo and Source Code */}
        <section
          aria-labelledby="project-links-heading"
          className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[18px] border border-[#242424] bg-[#0A0A0A] p-6"
        >
          <div className="space-y-1">
            <h2
              id="project-links-heading"
              className="text-lg font-semibold text-[#F5F5F5]"
            >
              Inspect the Live Product & Repository
            </h2>
            <p className="text-xs sm:text-sm text-[#A1A1AA]">
              All external links point directly to verified deployments and public repositories.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 text-xs sm:text-sm font-medium text-[#050505] hover:bg-[#E4E4E7] transition-colors"
              >
                <span>Live Website</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            )}

            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#242424] bg-[#11151E] px-5 py-2.5 text-xs sm:text-sm font-medium text-[#F5F5F5] hover:border-[#38BDF8]/60 transition-colors"
              >
                <FaGithub className="w-4 h-4" />
                <span>Source Code</span>
              </a>
            )}
          </div>
        </section>

        {/* 8. Relevant Customer Contact CTA */}
        <section
          aria-labelledby="case-study-cta-heading"
          className="rounded-[20px] border border-[#242424] bg-gradient-to-b from-[#0C1018] to-[#08090B] p-7 sm:p-10 text-center space-y-5"
        >
          <p className="text-xs font-semibold uppercase tracking-widest text-[#38BDF8]">
            Build With Intention
          </p>
          <h2
            id="case-study-cta-heading"
            className="text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F5]"
          >
            Need software engineered around a real workflow like {project.name}?
          </h2>
          <p className="mx-auto max-w-xl text-sm sm:text-base text-[#A1A1AA]">
            Let&apos;s discuss your product requirements, system architecture, and the cleanest path from concept to working software.
          </p>
          <div className="pt-1 flex flex-wrap justify-center gap-3">
            <button
              type="button"
              onClick={() => navigate("/#contact")}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#050505] hover:bg-[#E4E4E7] transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              <span>Discuss Your Project</span>
            </button>
            <button
              type="button"
              onClick={() => navigate("/work")}
              className="inline-flex items-center gap-2 rounded-full border border-[#242424] bg-[#0A0A0A] px-6 py-3 text-sm font-medium text-[#F5F5F5] hover:border-[#3F3F46] transition-colors"
            >
              <span>Browse All Case Studies</span>
            </button>
          </div>
        </section>

        {/* Prev / Next Project Footer Switcher */}
        <nav
          aria-label="Case study pagination"
          className="grid gap-4 sm:grid-cols-2 border-t border-[#242424] pt-8"
        >
          <button
            type="button"
            onClick={() => {
              setActiveImage(0);
              navigate(`/work/${prevProject.slug}`);
            }}
            className="flex items-center gap-3 rounded-[16px] border border-[#242424] bg-[#0A0A0A] p-4 text-left hover:border-[#38BDF8]/50 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 text-[#A1A1AA] shrink-0" />
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                Previous Project
              </div>
              <div className="text-sm font-semibold text-[#F5F5F5] truncate">
                {prevProject.name}
              </div>
            </div>
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveImage(0);
              navigate(`/work/${nextProject.slug}`);
            }}
            className="flex items-center justify-end gap-3 rounded-[16px] border border-[#242424] bg-[#0A0A0A] p-4 text-right hover:border-[#38BDF8]/50 transition-colors"
          >
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-wider text-[#71717A]">
                Next Project
              </div>
              <div className="text-sm font-semibold text-[#F5F5F5] truncate">
                {nextProject.name}
              </div>
            </div>
            <ArrowRight className="w-4 h-4 text-[#A1A1AA] shrink-0" />
          </button>
        </nav>
      </article>
    </main>
  );
}
