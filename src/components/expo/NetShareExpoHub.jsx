import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  FileText,
  Image as ImageIcon,
  Mail,
  PlaySquare,
  QrCode,
  UserCheck,
} from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import {
  EXPO_ROUTES,
  netshareExpoConfig,
} from "../../data/netshareExpoConfig";
import { useRouter } from "../../context/routerStore";
import HeroMediaViewer from "../explorer/HeroMediaViewer";
import PosterViewer from "./PosterViewer";
import VideoEmbedViewer from "./VideoEmbedViewer";
import QrManagementSection from "./QrManagementSection";

export default function NetShareExpoHub() {
  const { navigate } = useRouter();
  const { project, team, supervisor, poster, video } = netshareExpoConfig;
  const members = [team.hashim, team.saqlain];

  const resourceIndex = [
    {
      label: "Muhammad Hashim",
      meta: "CV",
      href: EXPO_ROUTES.hashimCv,
      icon: FileText,
    },
    {
      label: "Saqlain Mushtaq",
      meta: "CV",
      href: EXPO_ROUTES.saqlainCv,
      icon: FileText,
    },
    {
      label: "Exhibition Poster",
      meta: "PDF",
      href: EXPO_ROUTES.poster,
      icon: ImageIcon,
    },
    {
      label: "Demo Video",
      meta: "Media",
      href: EXPO_ROUTES.video,
      icon: PlaySquare,
    },
    {
      label: "QR Codes",
      meta: "Print",
      href: "#qr-codes",
      isHash: true,
      icon: QrCode,
    },
  ];

  return (
    <main className="expo-page-bg text-[var(--text-primary)] pb-16">
      {/* Exhibition Dossier Header */}
      <header className="border-b border-[var(--border-subtle)] bg-transparent pt-4 pb-8 sm:pt-6 sm:pb-10">
        <div className="container-studio space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <ArrowLeft size={15} />
              <span>Portfolio</span>
            </button>

            <span className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-xs font-medium text-[var(--text-secondary)]">
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
              />
              <span>{project.eventLabel}</span>
            </span>
          </div>

          <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-5 space-y-3">
              <p className="text-xs font-medium text-[var(--accent)] sm:text-sm">
                {project.department} · {project.institution}
              </p>

              <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:leading-[1.06]">
                {project.name}
              </h1>

              <p className="font-display text-base sm:text-lg font-semibold text-[var(--text-primary)] leading-snug">
                {project.subtitle}
              </p>

              <p className="text-sm sm:text-base leading-6 text-[var(--text-secondary)]">
                {project.description}
              </p>

              <div className="flex flex-wrap items-center gap-2.5 pt-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-[var(--text-primary)] px-4 sm:px-5 text-sm font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90"
                  >
                    <span>Live Project</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}

                <button
                  type="button"
                  onClick={() => navigate(EXPO_ROUTES.poster)}
                  className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <ImageIcon size={15} className="text-[var(--accent)]" />
                  <span>View Poster</span>
                </button>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7">
              <HeroMediaViewer
                projectName={project.name}
                fallbackImage={project.heroImage}
                gallery={project.screenshots}
                autoAdvanceMs={null}
                accentColor="var(--accent)"
              />
            </div>
          </div>

          {/* Connected Exhibition Resource Index Rail */}
          <nav
            aria-label="NetShare Expo resource links"
            className="studio-card grid grid-cols-2 overflow-hidden sm:grid-cols-3 lg:grid-cols-5"
          >
            {resourceIndex.map((item, idx) => {
              const Icon = item.icon;
              const isLastMobileOdd = idx === resourceIndex.length - 1;
              const cellClass = `group flex items-center justify-between gap-2.5 px-4 py-3 text-left transition-colors hover:bg-[var(--surface-hover)] border-[var(--border-subtle)] ${
                isLastMobileOdd ? "col-span-2 sm:col-span-1" : ""
              } ${idx < 4 ? "border-b lg:border-b-0" : ""} ${
                idx > 0 ? "lg:border-l" : ""
              } ${idx % 2 === 1 ? "border-l sm:border-l-0" : ""} ${
                idx === 1 || idx === 2 || idx === 4 ? "sm:border-l" : ""
              }`;

              const inner = (
                <>
                  <div className="flex min-w-0 items-center gap-2.5">
                    <Icon
                      size={16}
                      className="shrink-0 text-[var(--text-muted)] transition-colors group-hover:text-[var(--accent)]"
                    />
                    <div className="min-w-0">
                      <p className="truncate text-xs sm:text-sm font-semibold text-[var(--text-primary)]">
                        {item.label}
                      </p>
                      <p className="font-mono text-[10px] text-[var(--text-muted)]">
                        {item.meta}
                      </p>
                    </div>
                  </div>
                  <ArrowRight
                    size={13}
                    className="shrink-0 text-[var(--text-muted)] transition-transform group-hover:translate-x-0.5 group-hover:text-[var(--accent)]"
                  />
                </>
              );

              if (item.isHash) {
                return (
                  <a key={item.label} href={item.href} className={cellClass}>
                    {inner}
                  </a>
                );
              }
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => navigate(item.href)}
                  className={cellClass}
                >
                  {inner}
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <div className="container-studio space-y-10 pt-10">
        {/* 01 · Demo Video */}
        <section aria-labelledby="expo-video-heading" className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                01
              </span>
              <h2
                id="expo-video-heading"
                className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]"
              >
                Demo Video
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate(EXPO_ROUTES.video)}
              className="inline-flex shrink-0 items-center gap-1 text-xs sm:text-sm font-semibold text-[var(--accent)] hover:underline"
            >
              <span>Full Page</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <VideoEmbedViewer video={video} compact />
        </section>

        {/* 02 · Project Poster */}
        <section
          aria-labelledby="expo-poster-heading"
          className="border-t border-[var(--border-subtle)] pt-10 space-y-4"
        >
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-baseline gap-2.5">
              <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                02
              </span>
              <h2
                id="expo-poster-heading"
                className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]"
              >
                Project Poster
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate(EXPO_ROUTES.poster)}
              className="inline-flex shrink-0 items-center gap-1 text-xs sm:text-sm font-semibold text-[var(--accent)] hover:underline"
            >
              <span>Full Page</span>
              <ArrowRight size={14} />
            </button>
          </div>

          <PosterViewer poster={poster} compact />
        </section>

        {/* 03 · Team & Supervision */}
        <section
          aria-labelledby="expo-team-heading"
          className="border-t border-[var(--border-subtle)] pt-10 space-y-5"
        >
          <div className="flex items-baseline gap-2.5">
            <span className="font-mono text-xs font-semibold text-[var(--accent)]">
              03
            </span>
            <h2
              id="expo-team-heading"
              className="font-display text-xl sm:text-2xl font-bold text-[var(--text-primary)]"
            >
              Team &amp; CVs
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {members.map((member) => (
              <article
                key={member.id}
                className="studio-card flex h-full flex-col justify-between p-5"
              >
                <div className="space-y-3">
                  <div className="flex items-center gap-3.5">
                    {member.avatar ? (
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="h-12 w-12 shrink-0 rounded-[12px] border border-[var(--border-subtle)] object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-display text-base font-bold text-[var(--accent)]">
                        {member.initials}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold leading-snug text-[var(--text-primary)] truncate">
                        {member.name}
                      </h3>
                      <p className="text-xs sm:text-sm text-[var(--text-secondary)] truncate">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-6 text-[var(--text-secondary)]">
                    {member.focus}
                  </p>
                </div>

                <div className="mt-4 flex flex-wrap items-center gap-2 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => navigate(member.route)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-[9px] bg-[var(--text-primary)] px-3.5 text-xs sm:text-sm font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90"
                  >
                    <FileText size={14} />
                    <span>View CV</span>
                  </button>

                  {member.cvUrl && (
                    <a
                      href={member.cvUrl}
                      download={member.cvFileName}
                      className="inline-flex h-9 items-center gap-1.5 rounded-[9px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
                    >
                      <Download size={14} />
                      <span>PDF</span>
                    </a>
                  )}

                  {member.linkedinUrl && (
                    <a
                      href={member.linkedinUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} LinkedIn`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-[9px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <FaLinkedinIn size={14} />
                    </a>
                  )}

                  {member.githubUrl && (
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} GitHub`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-[9px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <FaGithub size={14} />
                    </a>
                  )}

                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      aria-label={`Email ${member.name}`}
                      className="inline-flex h-9 w-9 items-center justify-center rounded-[9px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <Mail size={14} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Supervisor Details */}
          <div className="studio-card flex flex-col gap-3 border-l-2 border-l-[var(--accent)] p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
            <div className="flex items-center gap-3">
              <span className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                <UserCheck size={18} />
              </span>
              <div>
                <p className="font-mono text-[11px] font-medium text-[var(--text-muted)]">
                  Project Supervisor
                </p>
                <h3 className="font-display text-base font-bold text-[var(--text-primary)]">
                  {supervisor.name}
                </h3>
                <p className="text-xs sm:text-sm text-[var(--text-secondary)]">
                  {[supervisor.department, supervisor.institution]
                    .filter(Boolean)
                    .join(" · ")}
                </p>
              </div>
            </div>

            {(supervisor.linkedinUrl || supervisor.email) && (
              <div className="flex items-center gap-2">
                {supervisor.linkedinUrl && (
                  <a
                    href={supervisor.linkedinUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <FaLinkedinIn size={13} />
                    <span>LinkedIn</span>
                  </a>
                )}
                {supervisor.email && (
                  <a
                    href={`mailto:${supervisor.email}`}
                    className="inline-flex h-9 items-center gap-1.5 rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3 text-xs font-semibold text-[var(--text-primary)]"
                  >
                    <Mail size={13} />
                    <span>Email</span>
                  </a>
                )}
              </div>
            )}
          </div>
        </section>

        {/* 04 · Permanent QR Codes */}
        <QrManagementSection />
      </div>
    </main>
  );
}
