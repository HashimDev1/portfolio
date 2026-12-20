import { useEffect, useState } from "react";
import {
  Accessibility,
  Activity,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  FileDiff,
  Gauge,
  Globe,
  Languages,
  Mail,
  Maximize2,
  MonitorCheck,
  ShieldCheck,
  ShoppingBag,
  UserCheck,
  X,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { netshareShowcaseData } from "../../data/netshareShowcaseData";
import { useRouter } from "../../context/routerStore";
import NetShareNetworkGraphic from "./NetShareNetworkGraphic";
import NetShareArchitectureDiagram from "./NetShareArchitectureDiagram";

const CAPABILITY_ICONS = {
  Gauge,
  Globe,
  Accessibility,
  Languages,
  ShieldCheck,
  Activity,
  FileDiff,
  ShoppingBag,
  MonitorCheck,
};

export default function NetShareShowcasePage() {
  const { navigate } = useRouter();
  const [capabilityFilter, setCapabilityFilter] = useState("all");
  const [lightboxShot, setLightboxShot] = useState(null);

  const {
    seo,
    hero,
    problems,
    workflowStages,
    screenshots,
    capabilities,
    differentiators,
    techCategories,
    team,
    supervisor,
    importantLinks,
    printAssets,
  } = netshareShowcaseData;

  // SEO metadata update while keeping existing portfolio metadata intact on exit.
  useEffect(() => {
    const prevTitle = document.title;
    const descTag = document.querySelector('meta[name="description"]');
    const prevDesc = descTag?.getAttribute("content") || "";
    const ogTitle = document.querySelector('meta[property="og:title"]');
    const prevOgTitle = ogTitle?.getAttribute("content") || "";
    const ogDesc = document.querySelector('meta[property="og:description"]');
    const prevOgDesc = ogDesc?.getAttribute("content") || "";
    const ogUrl = document.querySelector('meta[property="og:url"]');
    const prevOgUrl = ogUrl?.getAttribute("content") || "";

    document.title = seo.title;
    if (descTag) descTag.setAttribute("content", seo.description);
    if (ogTitle) ogTitle.setAttribute("content", seo.title);
    if (ogDesc) ogDesc.setAttribute("content", seo.description);
    if (ogUrl) {
      ogUrl.setAttribute(
        "content",
        "https://portfolio055.vercel.app/projects/netshare"
      );
    }

    return () => {
      document.title = prevTitle;
      if (descTag) descTag.setAttribute("content", prevDesc);
      if (ogTitle) ogTitle.setAttribute("content", prevOgTitle);
      if (ogDesc) ogDesc.setAttribute("content", prevOgDesc);
      if (ogUrl) ogUrl.setAttribute("content", prevOgUrl);
    };
  }, [seo.description, seo.title]);

  useEffect(() => {
    if (!lightboxShot) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") setLightboxShot(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightboxShot]);

  const scrollToSection = (id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  const implementedCount = capabilities.filter(
    (c) => c.status === "implemented"
  ).length;
  const gatedCount = capabilities.filter((c) => c.status === "gated").length;
  const visibleCapabilities =
    capabilityFilter === "all"
      ? capabilities
      : capabilities.filter((c) => c.status === capabilityFilter);

  return (
    <main className="ns-showcase">
      {/* SECTION A — Project Hero (Deep Forest Green anchor with subtle network motif) */}
      <section
        id="overview"
        className="relative overflow-hidden border-b border-[var(--ns-forest-line)] bg-[var(--ns-forest)] text-[var(--ns-ivory)]"
      >
        {/* Subtle distributed network SVG graphic */}
        <NetShareNetworkGraphic className="pointer-events-none absolute -right-16 top-0 hidden h-[360px] w-[520px] opacity-80 lg:block" />

        <div className="container-studio relative pt-6 pb-12 sm:pt-8 sm:pb-16 lg:pb-20">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--ns-ivory-muted)] transition-colors hover:text-white"
            >
              <ArrowLeft size={15} />
              <span>Portfolio</span>
            </button>

            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--ns-forest-line)] bg-[var(--ns-forest-elev)] px-3 py-1 text-xs font-medium text-emerald-200">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#34D399]"
              />
              {hero.eyebrow}
            </span>
          </div>

          <div className="mt-8 grid items-center gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-12">
            <div className="min-w-0 lg:col-span-6 space-y-5">
              <div>
                <p className="font-mono text-xs font-medium tracking-[0.16em] text-emerald-300">
                  {hero.name}
                </p>
                <h1 className="font-display mt-2 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                  {hero.tagline}
                </h1>
                <p className="font-display mt-3 text-lg font-medium text-emerald-100/95 sm:text-xl">
                  {hero.subtitle}
                </p>
              </div>

              <p className="max-w-xl text-sm leading-7 text-[var(--ns-ivory-muted)] sm:text-base">
                {hero.intro}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href={hero.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#10B981] px-5 text-sm font-semibold text-[#042318] transition-colors hover:bg-[#34D399]"
                >
                  <span>Explore Live Project</span>
                  <ArrowUpRight size={15} />
                </a>

                <button
                  type="button"
                  onClick={() => scrollToSection("architecture")}
                  className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-[var(--ns-forest-line)] bg-[var(--ns-forest-elev)] px-5 text-sm font-medium text-white transition-colors hover:border-emerald-300/45"
                >
                  <span>View Architecture</span>
                </button>

                <button
                  type="button"
                  onClick={() => scrollToSection("team")}
                  className="inline-flex h-11 items-center gap-1.5 px-2 text-sm font-medium text-emerald-200 transition-colors hover:text-white"
                >
                  <span>Meet the Team</span>
                  <ArrowRight size={14} />
                </button>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6">
              <div className="overflow-hidden rounded-[16px] border border-[var(--ns-forest-line)] bg-[#060E0B]">
                <img
                  src={hero.heroImage}
                  alt={hero.heroImageAlt}
                  className="aspect-[16/10] w-full object-cover object-top"
                />
              </div>
              <p className="mt-2.5 flex items-center justify-between font-mono text-[11px] text-[var(--ns-ivory-muted)]">
                <span>Live web platform</span>
                <span>netshare-kohl.vercel.app</span>
              </p>
            </div>
          </div>

          {/* Quiet in-page index */}
          <nav
            aria-label="NetShare page sections"
            className="mt-10 flex flex-wrap gap-x-6 gap-y-2 border-t border-[var(--ns-forest-line)] pt-5 text-xs font-medium text-[var(--ns-ivory-muted)] sm:text-sm"
          >
            {[
              ["problem", "01 Problem"],
              ["architecture", "02 Architecture"],
              ["capabilities", "03 Capabilities"],
              ["differentiators", "04 Strengths"],
              ["stack", "05 Tech Stack"],
              ["team", "06 Team"],
              ["links", "07 Links"],
            ].map(([id, label]) => (
              <button
                key={id}
                type="button"
                onClick={() => scrollToSection(id)}
                className="transition-colors hover:text-emerald-300"
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
      </section>

      {/* SECTION B — The Problem We Solve */}
      <section
        id="problem"
        aria-labelledby="ns-problem-heading"
        className="border-b border-[var(--ns-border)] py-16 lg:py-20"
      >
        <div className="container-studio grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 space-y-3">
            <p className="font-mono text-xs font-medium text-[var(--ns-emerald)]">
              01 · The Problem We Solve
            </p>
            <h2
              id="ns-problem-heading"
              className="font-display text-3xl font-bold leading-tight text-[var(--ns-text)] sm:text-4xl"
            >
              One datacenter cannot reflect every real user.
            </h2>
            <p className="text-sm leading-6 text-[var(--ns-text-secondary)] sm:text-base">
              NetShare brings regional execution, evidence capture, and readable findings into one structured workflow.
            </p>
          </div>

          <div className="divide-y divide-[var(--ns-border)] border-y border-[var(--ns-border)] lg:col-span-8">
            {problems.map((item) => (
              <div
                key={item.index}
                className="grid gap-2 py-5 sm:grid-cols-12 sm:gap-6"
              >
                <div className="flex items-start gap-3 sm:col-span-6">
                  <span className="mt-0.5 font-mono text-xs font-medium text-[var(--ns-emerald)]">
                    {item.index}
                  </span>
                  <p className="font-display text-base font-semibold leading-snug text-[var(--ns-text)]">
                    {item.challenge}
                  </p>
                </div>
                <p className="pl-7 text-sm leading-6 text-[var(--ns-text-secondary)] sm:col-span-6 sm:pl-0">
                  {item.response}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION C — How NetShare Works (Architecture Diagram + Real Captures) */}
      <section
        id="architecture"
        aria-labelledby="ns-arch-heading"
        className="border-b border-[var(--ns-border)] bg-[var(--ns-surface-alt)] py-16 lg:py-20"
      >
        <div className="container-studio space-y-10">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono text-xs font-medium text-[var(--ns-emerald)]">
                02 · How NetShare Works
              </p>
              <h2
                id="ns-arch-heading"
                className="font-display text-3xl font-bold leading-tight text-[var(--ns-text)] sm:text-4xl"
              >
                Cloud execution and distributed nodes in one pipeline.
              </h2>
              <p className="text-sm leading-6 text-[var(--ns-text-secondary)] sm:text-base">
                Every stage below reflects the implemented architecture — click any block to inspect its role and guardrails.
              </p>
            </div>

            <div className="flex flex-wrap gap-2 text-xs text-[var(--ns-text-secondary)]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ns-border)] bg-[var(--ns-surface)] px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-[var(--ns-text-muted)]" />
                Cloud / Fallback
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ns-emerald-line)] bg-[var(--ns-emerald-soft)] px-3 py-1 text-[var(--ns-emerald)]">
                <span className="h-2 w-2 rounded-full bg-[var(--ns-emerald)]" />
                Opt-in Android Nodes
              </span>
            </div>
          </div>

          <NetShareArchitectureDiagram stages={workflowStages} />

          {/* Real verified product screenshots */}
          <div className="space-y-4 border-t border-[var(--ns-border)] pt-8">
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="font-display text-lg font-semibold text-[var(--ns-text)]">
                Product Interface Captures
              </h3>
              <span className="font-mono text-[11px] text-[var(--ns-text-muted)]">
                Click to expand
              </span>
            </div>

            <div className="grid gap-5 md:grid-cols-3">
              {screenshots.map((shot) => (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setLightboxShot(shot)}
                  className="group overflow-hidden rounded-[14px] border border-[var(--ns-border)] bg-[var(--ns-surface)] text-left transition-colors hover:border-[var(--ns-emerald)]"
                >
                  <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#081510]">
                    <img
                      src={shot.src}
                      alt={shot.title}
                      loading="lazy"
                      className="h-full w-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.02]"
                    />
                    <span className="absolute right-2.5 top-2.5 inline-flex h-7 w-7 items-center justify-center rounded-full border border-white/20 bg-black/55 text-white opacity-0 transition-opacity group-hover:opacity-100">
                      <Maximize2 size={13} />
                    </span>
                  </div>
                  <div className="p-4">
                    <p className="font-display text-sm font-semibold text-[var(--ns-text)]">
                      {shot.title}
                    </p>
                    <p className="mt-1 text-xs leading-5 text-[var(--ns-text-secondary)]">
                      {shot.caption}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION D — Existing Platform Capabilities (All 9 Service Families) */}
      <section
        id="capabilities"
        aria-labelledby="ns-cap-heading"
        className="border-b border-[var(--ns-border)] py-16 lg:py-20"
      >
        <div className="container-studio space-y-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="max-w-2xl space-y-2.5">
              <p className="font-mono text-xs font-medium text-[var(--ns-emerald)]">
                03 · Existing Platform Capabilities
              </p>
              <h2
                id="ns-cap-heading"
                className="font-display text-3xl font-bold leading-tight text-[var(--ns-text)] sm:text-4xl"
              >
                Nine website intelligence service families.
              </h2>
              <p className="text-sm leading-6 text-[var(--ns-text-secondary)] sm:text-base">
                Status labels honestly distinguish implemented core checks from feature-gated modules kept disabled by default pending egress isolation.
              </p>
            </div>

            <div
              role="group"
              aria-label="Filter capabilities by status"
              className="inline-flex w-fit rounded-[10px] border border-[var(--ns-border)] bg-[var(--ns-surface)] p-1 text-xs font-medium"
            >
              {[
                ["all", `All (${capabilities.length})`],
                ["implemented", `Implemented (${implementedCount})`],
                ["gated", `Feature-Gated (${gatedCount})`],
              ].map(([key, label]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => setCapabilityFilter(key)}
                  className={`rounded-[7px] px-3 py-1.5 transition-colors ${
                    capabilityFilter === key
                      ? "bg-[var(--ns-forest)] text-white"
                      : "text-[var(--ns-text-secondary)] hover:text-[var(--ns-text)]"
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid overflow-hidden rounded-[16px] border border-[var(--ns-border)] bg-[var(--ns-border)] gap-px sm:grid-cols-2 lg:grid-cols-3">
            {visibleCapabilities.map((cap) => {
              const Icon = CAPABILITY_ICONS[cap.icon] || Globe;
              const isImpl = cap.status === "implemented";

              return (
                <article
                  key={cap.id}
                  className="flex h-full flex-col justify-between bg-[var(--ns-surface)] p-6"
                >
                  <div className="space-y-3">
                    <div className="flex items-start justify-between gap-3">
                      <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[9px] border border-[var(--ns-border)] bg-[var(--ns-surface-alt)] text-[var(--ns-emerald)]">
                        <Icon size={17} strokeWidth={1.75} />
                      </span>

                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${
                          isImpl
                            ? "border-[var(--ns-emerald-line)] bg-[var(--ns-emerald-soft)] text-[var(--ns-emerald)]"
                            : "border-[var(--ns-gated-border)] bg-[var(--ns-gated-bg)] text-[var(--ns-gated-text)]"
                        }`}
                      >
                        <span
                          aria-hidden="true"
                          className={`h-1.5 w-1.5 rounded-full ${
                            isImpl ? "bg-[var(--ns-emerald)]" : "bg-current opacity-60"
                          }`}
                        />
                        {cap.statusLabel}
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-[var(--ns-text)]">
                      {cap.name}
                    </h3>

                    <p className="text-sm leading-6 text-[var(--ns-text-secondary)]">
                      {cap.explanation}
                    </p>
                  </div>

                  <dl className="mt-5 space-y-2 border-t border-[var(--ns-border)] pt-4 text-xs leading-5">
                    <div>
                      <dt className="font-semibold text-[var(--ns-text)]">
                        Use case
                      </dt>
                      <dd className="text-[var(--ns-text-secondary)]">
                        {cap.useCase}
                      </dd>
                    </div>
                    <div>
                      <dt className="font-semibold text-[var(--ns-text)]">
                        Evidence / output
                      </dt>
                      <dd className="text-[var(--ns-text-secondary)]">
                        {cap.output}
                      </dd>
                    </div>
                  </dl>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* SECTION E — What Makes NetShare Different? */}
      <section
        id="differentiators"
        aria-labelledby="ns-diff-heading"
        className="border-b border-[var(--ns-border)] bg-[var(--ns-surface-alt)] py-16 lg:py-20"
      >
        <div className="container-studio grid gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-4 space-y-2.5">
            <p className="font-mono text-xs font-medium text-[var(--ns-emerald)]">
              04 · What Makes NetShare Different
            </p>
            <h2
              id="ns-diff-heading"
              className="font-display text-3xl font-bold leading-tight text-[var(--ns-text)] sm:text-4xl"
            >
              Built for verifiable, consent-first testing.
            </h2>
            <p className="text-sm leading-6 text-[var(--ns-text-secondary)] sm:text-base">
              Practical design choices that separate real network evidence from guesswork.
            </p>
          </div>

          <div className="grid gap-x-8 gap-y-7 sm:grid-cols-2 lg:col-span-8">
            {differentiators.map((item, idx) => (
              <div
                key={item.title}
                className="border-t border-[var(--ns-border-strong)] pt-4 space-y-1.5"
              >
                <span className="font-mono text-[11px] font-medium text-[var(--ns-emerald)]">
                  0{idx + 1}
                </span>
                <h3 className="font-display text-base font-semibold text-[var(--ns-text)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-6 text-[var(--ns-text-secondary)]">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION F — Technology Stack (6 verified categories) */}
      <section
        id="stack"
        aria-labelledby="ns-stack-heading"
        className="border-b border-[var(--ns-border)] py-16 lg:py-20"
      >
        <div className="container-studio space-y-8">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-medium text-[var(--ns-emerald)]">
              05 · Technology Stack
            </p>
            <h2
              id="ns-stack-heading"
              className="font-display text-3xl font-bold leading-tight text-[var(--ns-text)] sm:text-4xl"
            >
              Verified implementation stack.
            </h2>
            <p className="text-sm leading-6 text-[var(--ns-text-secondary)] sm:text-base">
              Only technologies documented in the project implementation and team engineering records are listed.
            </p>
          </div>

          <div className="divide-y divide-[var(--ns-border)] border-y border-[var(--ns-border)]">
            {techCategories.map((group) => (
              <div
                key={group.category}
                className="grid gap-3 py-5 md:grid-cols-12 md:items-center"
              >
                <h3 className="font-display text-sm font-semibold text-[var(--ns-text)] md:col-span-3">
                  {group.category}
                </h3>
                <div className="flex flex-wrap gap-2 md:col-span-9">
                  {group.items.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-[8px] border border-[var(--ns-border)] bg-[var(--ns-surface)] px-3 py-1 font-mono text-xs text-[var(--ns-text-secondary)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SECTIONS G & H — Project Team & Project Supervisor */}
      <section
        id="team"
        aria-labelledby="ns-team-heading"
        className="border-b border-[var(--ns-border)] bg-[var(--ns-surface-alt)] py-16 lg:py-20"
      >
        <div className="container-studio space-y-10">
          <div className="max-w-2xl space-y-2.5">
            <p className="font-mono text-xs font-medium text-[var(--ns-emerald)]">
              06 · Project Team &amp; Supervision
            </p>
            <h2
              id="ns-team-heading"
              className="font-display text-3xl font-bold leading-tight text-[var(--ns-text)] sm:text-4xl"
            >
              The people behind NetShare.
            </h2>
          </div>

          {/* Team Members */}
          <div className="grid gap-6 md:grid-cols-2">
            {team.map((member) => (
              <article
                key={member.id}
                className="flex h-full flex-col justify-between rounded-[16px] border border-[var(--ns-border)] bg-[var(--ns-surface)] p-6 sm:p-7"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    {member.avatar ? (
                      <img
                        src={member.avatar}
                        alt={member.name}
                        loading="lazy"
                        className="h-14 w-14 shrink-0 rounded-[12px] border border-[var(--ns-border)] object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[12px] border border-[var(--ns-emerald-line)] bg-[var(--ns-emerald-soft)] font-display text-lg font-bold text-[var(--ns-emerald)]">
                        {member.initials}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-bold text-[var(--ns-text)]">
                        {member.name}
                      </h3>
                      <p className="text-xs font-medium text-[var(--ns-text-muted)]">
                        Developer · COMSATS University Islamabad
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-6 text-[var(--ns-text-secondary)]">
                    {member.contribution}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-[var(--ns-border)] pt-4">
                  {member.linkedinUrl && (
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[var(--ns-border)] bg-[var(--ns-surface-alt)] px-3 text-xs font-semibold text-[var(--ns-text)] transition-colors hover:border-[var(--ns-emerald)]"
                    >
                      <FaLinkedinIn size={13} className="text-[var(--ns-emerald)]" />
                      <span>LinkedIn</span>
                    </a>
                  )}

                  {member.githubUrl && (
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[var(--ns-border)] bg-[var(--ns-surface-alt)] px-3 text-xs font-semibold text-[var(--ns-text)] transition-colors hover:border-[var(--ns-emerald)]"
                    >
                      <FaGithub size={14} />
                      <span>GitHub</span>
                    </a>
                  )}

                  {member.portfolioUrl && (
                    <a
                      href={member.portfolioUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[var(--ns-border)] bg-[var(--ns-surface-alt)] px-3 text-xs font-semibold text-[var(--ns-text)] transition-colors hover:border-[var(--ns-emerald)]"
                    >
                      <span>Portfolio</span>
                      <ArrowUpRight size={13} />
                    </a>
                  )}

                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[var(--ns-border)] bg-[var(--ns-surface-alt)] px-3 text-xs font-semibold text-[var(--ns-text)] transition-colors hover:border-[var(--ns-emerald)]"
                    >
                      <Mail size={13} />
                      <span>Email</span>
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Section H — Project Supervisor */}
          <div
            id="supervisor"
            className="flex flex-col gap-3 rounded-[16px] border border-[var(--ns-border)] border-l-[3px] border-l-[var(--ns-emerald)] bg-[var(--ns-surface)] p-6 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="flex items-center gap-4">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-[var(--ns-emerald-line)] bg-[var(--ns-emerald-soft)] text-[var(--ns-emerald)]">
                <UserCheck size={20} />
              </span>
              <div>
                <p className="font-mono text-xs font-medium text-[var(--ns-emerald)]">
                  {supervisor.label}
                </p>
                <h3 className="font-display text-lg font-bold text-[var(--ns-text)]">
                  {supervisor.name}
                </h3>
                <p className="text-sm text-[var(--ns-text-secondary)]">
                  {supervisor.institution}
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION I — Important Project Links */}
      <section
        id="links"
        aria-labelledby="ns-links-heading"
        className="border-b border-[var(--ns-border)] py-16 lg:py-20"
      >
        <div className="container-studio space-y-8">
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="space-y-2.5">
              <p className="font-mono text-xs font-medium text-[var(--ns-emerald)]">
                07 · Important Project Links
              </p>
              <h2
                id="ns-links-heading"
                className="font-display text-3xl font-bold leading-tight text-[var(--ns-text)] sm:text-4xl"
              >
                Explore the platform and resources.
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <a
                href={hero.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-[8px] bg-[var(--ns-forest)] px-3.5 text-xs font-semibold text-white hover:opacity-90"
              >
                <span>Open Live Platform</span>
                <ArrowUpRight size={13} />
              </a>
              <button
                type="button"
                onClick={() => scrollToSection("team")}
                className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[var(--ns-border)] bg-[var(--ns-surface)] px-3.5 text-xs font-semibold text-[var(--ns-text)] hover:border-[var(--ns-emerald)]"
              >
                Meet the Team
              </button>
              <a
                href="https://github.com/HashimDev1"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[var(--ns-border)] bg-[var(--ns-surface)] px-3.5 text-xs font-semibold text-[var(--ns-text)] hover:border-[var(--ns-emerald)]"
              >
                View Developer Profile
              </a>
              <button
                type="button"
                onClick={() => scrollToSection("architecture")}
                className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[var(--ns-border)] bg-[var(--ns-surface)] px-3.5 text-xs font-semibold text-[var(--ns-text)] hover:border-[var(--ns-emerald)]"
              >
                Explore Project Architecture
              </button>
            </div>
          </div>

          <div className="divide-y divide-[var(--ns-border)] border-y border-[var(--ns-border)]">
            {importantLinks.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col justify-between gap-2 py-4 transition-colors hover:bg-[var(--ns-surface-alt)] sm:flex-row sm:items-center sm:px-3"
              >
                <div>
                  <p className="font-display text-base font-semibold text-[var(--ns-text)]">
                    {link.label}
                  </p>
                  <p className="text-xs text-[var(--ns-text-secondary)]">
                    {link.note}
                  </p>
                </div>
                <div className="flex items-center gap-2 font-mono text-xs text-[var(--ns-emerald)]">
                  <span>{link.value}</span>
                  <ArrowUpRight
                    size={14}
                    className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                  />
                </div>
              </a>
            ))}
          </div>

          {/* Subtle print/QR asset links for the team */}
          <div className="flex flex-wrap items-center justify-between gap-3 pt-1 text-xs text-[var(--ns-text-muted)]">
            <span>Permanent networking card &amp; QR exports:</span>
            <div className="flex flex-wrap gap-2">
              <a
                href={printAssets.cardPdf}
                download="netshare-mini-card.pdf"
                className="inline-flex items-center gap-1.5 rounded-[7px] border border-[var(--ns-border)] bg-[var(--ns-surface)] px-2.5 py-1 font-medium text-[var(--ns-text-secondary)] hover:border-[var(--ns-emerald)] hover:text-[var(--ns-text)]"
              >
                <Download size={12} />
                Card PDF
              </a>
              <a
                href={printAssets.cardPng}
                download="netshare-mini-card.png"
                className="inline-flex items-center gap-1.5 rounded-[7px] border border-[var(--ns-border)] bg-[var(--ns-surface)] px-2.5 py-1 font-medium text-[var(--ns-text-secondary)] hover:border-[var(--ns-emerald)] hover:text-[var(--ns-text)]"
              >
                <Download size={12} />
                Card PNG
              </a>
              <a
                href={printAssets.qrPng}
                download="netshare-project-qr.png"
                className="inline-flex items-center gap-1.5 rounded-[7px] border border-[var(--ns-border)] bg-[var(--ns-surface)] px-2.5 py-1 font-medium text-[var(--ns-text-secondary)] hover:border-[var(--ns-emerald)] hover:text-[var(--ns-text)]"
              >
                <Download size={12} />
                QR PNG
              </a>
              <a
                href={printAssets.qrSvg}
                download="netshare-project-qr.svg"
                className="inline-flex items-center gap-1.5 rounded-[7px] border border-[var(--ns-border)] bg-[var(--ns-surface)] px-2.5 py-1 font-medium text-[var(--ns-text-secondary)] hover:border-[var(--ns-emerald)] hover:text-[var(--ns-text)]"
              >
                <Download size={12} />
                QR SVG
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION J — Final Call to Action */}
      <section
        id="cta"
        aria-labelledby="ns-cta-heading"
        className="relative overflow-hidden bg-[var(--ns-forest)] py-16 text-[var(--ns-ivory)] lg:py-20"
      >
        <NetShareNetworkGraphic className="pointer-events-none absolute -bottom-24 -left-16 hidden h-[300px] w-[420px] opacity-50 lg:block" />
        <div className="container-studio relative flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-center">
          <div className="max-w-xl space-y-3">
            <h2
              id="ns-cta-heading"
              className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl"
            >
              Interested in NetShare?
            </h2>
            <p className="text-base leading-7 text-[var(--ns-ivory-muted)]">
              Explore the platform, understand its architecture, and connect with the people behind its development.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <a
              href={hero.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[#10B981] px-5 text-sm font-semibold text-[#042318] transition-colors hover:bg-[#34D399]"
            >
              <span>Explore NetShare</span>
              <ArrowUpRight size={15} />
            </a>
            <button
              type="button"
              onClick={() => scrollToSection("team")}
              className="inline-flex h-11 items-center rounded-[10px] border border-[var(--ns-forest-line)] bg-[var(--ns-forest-elev)] px-5 text-sm font-medium text-white transition-colors hover:border-emerald-300/45"
            >
              Connect with the Team
            </button>
            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex h-11 items-center rounded-[10px] px-3 text-sm font-medium text-emerald-200 transition-colors hover:text-white"
            >
              Visit Portfolio
            </button>
          </div>
        </div>
      </section>

      {/* Lightbox for Product Captures */}
      {lightboxShot && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxShot.title}
          onClick={() => setLightboxShot(null)}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-black/90 p-4 backdrop-blur-sm sm:p-8"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex items-center justify-between gap-4 text-white"
          >
            <div>
              <h3 className="font-display text-base font-semibold sm:text-lg">
                {lightboxShot.title}
              </h3>
              <p className="text-xs text-zinc-300 sm:text-sm">
                {lightboxShot.caption}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setLightboxShot(null)}
              aria-label="Close preview"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-4 text-xs font-medium text-white hover:bg-white/20"
            >
              <X size={15} />
              <span>Close</span>
            </button>
          </div>

          <div
            onClick={(e) => e.stopPropagation()}
            className="my-4 flex flex-1 items-center justify-center overflow-auto"
          >
            <img
              src={lightboxShot.src}
              alt={lightboxShot.title}
              className="max-h-full max-w-full rounded-[10px] object-contain"
            />
          </div>
        </div>
      )}
    </main>
  );
}
