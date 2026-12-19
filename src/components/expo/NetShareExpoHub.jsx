import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Download,
  FileText,
  Image as ImageIcon,
  Layers,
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
import PdfResourceViewer from "./PdfResourceViewer";
import PosterViewer from "./PosterViewer";
import VideoEmbedViewer from "./VideoEmbedViewer";
import QrManagementSection from "./QrManagementSection";

export default function NetShareExpoHub() {
  const { navigate } = useRouter();
  const { project, team, supervisor, poster, video } = netshareExpoConfig;
  const members = [team.hashim, team.saqlain];

  const quickLinks = [
    {
      label: "Muhammad Hashim CV",
      href: EXPO_ROUTES.hashimCv,
      icon: FileText,
    },
    {
      label: "Saqlain Mushtaq CV",
      href: EXPO_ROUTES.saqlainCv,
      icon: FileText,
    },
    {
      label: "Project Poster",
      href: EXPO_ROUTES.poster,
      icon: ImageIcon,
    },
    {
      label: "Demo Video",
      href: EXPO_ROUTES.video,
      icon: PlaySquare,
    },
    {
      label: "QR Codes",
      href: "#qr-codes",
      isHash: true,
      icon: QrCode,
    },
  ];

  return (
    <main className="bg-[var(--bg-main)] text-[var(--text-primary)] pb-20">
      {/* Expo Hub Header */}
      <header className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] pt-6 pb-12 sm:pt-10 sm:pb-16">
        <div className="container-studio space-y-8">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => navigate("/")}
              className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
            >
              <ArrowLeft size={15} />
              <span>Portfolio Home</span>
            </button>

            <span className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3 py-1 text-xs font-medium text-[var(--accent)]">
              {project.eventLabel}
            </span>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-10">
            <div className="min-w-0 lg:col-span-5 space-y-4">
              <p className="text-sm font-semibold text-[var(--accent)]">
                {project.institution}
              </p>

              <h1 className="font-display text-4xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                {project.name}
              </h1>

              <p className="font-display text-xl sm:text-2xl font-semibold text-[var(--text-primary)] leading-snug">
                {project.subtitle}
              </p>

              <p className="text-base leading-7 text-[var(--text-secondary)]">
                {project.description}
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[var(--text-primary)] px-5 text-sm font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90"
                  >
                    <span>Live Project</span>
                    <ArrowUpRight size={15} />
                  </a>
                )}

                {project.githubUrl && (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    <FaGithub size={16} />
                    <span>GitHub</span>
                  </a>
                )}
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

          {/* Direct Links to Individual Permanent Resource Pages */}
          <nav
            aria-label="NetShare Expo resource links"
            className="flex flex-wrap gap-2.5 border-t border-[var(--border-subtle)] pt-6"
          >
            {quickLinks.map((item) => {
              const Icon = item.icon;
              if (item.isHash) {
                return (
                  <a
                    key={item.label}
                    href={item.href}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                  >
                    <Icon size={15} className="text-[var(--accent)]" />
                    <span>{item.label}</span>
                  </a>
                );
              }
              return (
                <button
                  key={item.label}
                  type="button"
                  onClick={() => navigate(item.href)}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 py-2 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <Icon size={15} className="text-[var(--accent)]" />
                  <span>{item.label}</span>
                  <ArrowRight size={13} className="text-[var(--text-muted)]" />
                </button>
              );
            })}
          </nav>
        </div>
      </header>

      <div className="container-studio space-y-16 pt-14">
        {/* Architecture Flow */}
        <section aria-labelledby="expo-arch-heading" className="space-y-6">
          <div>
            <p className="text-sm font-medium text-[var(--accent)]">
              System Architecture
            </p>
            <h2
              id="expo-arch-heading"
              className="font-display mt-2 text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
            >
              How NetShare Is Engineered
            </h2>
          </div>

          <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-5">
            {project.architecture.map((layer) => (
              <div
                key={layer.step}
                className="studio-card flex flex-col gap-2.5 p-5"
              >
                <span className="font-mono text-xs font-semibold text-[var(--accent)]">
                  {layer.step}
                </span>
                <h3 className="font-display text-base font-bold leading-snug text-[var(--text-primary)]">
                  {layer.title}
                </h3>
                <p className="text-sm leading-6 text-[var(--text-secondary)]">
                  {layer.detail}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Features & Tech Stack */}
        <section
          aria-labelledby="expo-features-heading"
          className="grid gap-10 border-t border-[var(--border-subtle)] pt-14 lg:grid-cols-12"
        >
          <div className="lg:col-span-7 space-y-6">
            <div>
              <p className="text-sm font-medium text-[var(--accent)]">
                Key Capabilities
              </p>
              <h2
                id="expo-features-heading"
                className="font-display mt-2 text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
              >
                Core Features
              </h2>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              {project.features.map((feat) => (
                <div key={feat.title} className="studio-card p-5 space-y-1.5">
                  <h3 className="font-display text-base font-semibold text-[var(--text-primary)]">
                    {feat.title}
                  </h3>
                  <p className="text-sm leading-6 text-[var(--text-secondary)]">
                    {feat.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 space-y-6 lg:border-l lg:border-[var(--border-subtle)] lg:pl-10">
            <div className="flex items-center gap-2">
              <Layers size={18} className="text-[var(--accent)]" />
              <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
                Technology Stack
              </h2>
            </div>
            <p className="text-sm sm:text-base leading-6 text-[var(--text-secondary)]">
              Built across web, mobile, real-time signaling, distributed queuing, and ML-assisted node scoring.
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-sm font-medium text-[var(--text-primary)]"
                >
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent)]"
                  />
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </section>

        {/* Embedded Demo Video */}
        <section
          aria-labelledby="expo-video-heading"
          className="border-t border-[var(--border-subtle)] pt-14 space-y-6"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[var(--accent)]">
                Demonstration
              </p>
              <h2
                id="expo-video-heading"
                className="font-display mt-2 text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
              >
                Project Video
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate(EXPO_ROUTES.video)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
            >
              <span>Open Dedicated Video Page</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <VideoEmbedViewer video={video} />
        </section>

        {/* Project Poster */}
        <section
          aria-labelledby="expo-poster-heading"
          className="border-t border-[var(--border-subtle)] pt-14 space-y-6"
        >
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-medium text-[var(--accent)]">
                Exhibition Poster
              </p>
              <h2
                id="expo-poster-heading"
                className="font-display mt-2 text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
              >
                Project Poster
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigate(EXPO_ROUTES.poster)}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
            >
              <span>Open Dedicated Poster Page</span>
              <ArrowRight size={15} />
            </button>
          </div>

          <PosterViewer poster={poster} compact />
        </section>

        {/* Team, CVs & Supervisor */}
        <section
          aria-labelledby="expo-team-heading"
          className="border-t border-[var(--border-subtle)] pt-14 space-y-8"
        >
          <div>
            <p className="text-sm font-medium text-[var(--accent)]">
              Team &amp; Supervision
            </p>
            <h2
              id="expo-team-heading"
              className="font-display mt-2 text-2xl sm:text-3xl font-bold text-[var(--text-primary)]"
            >
              Meet the Team &amp; CVs
            </h2>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            {members.map((member) => (
              <article
                key={member.id}
                className="studio-card flex h-full flex-col justify-between p-6"
              >
                <div className="space-y-4">
                  <div className="flex items-center gap-4">
                    {member.avatar ? (
                      <img
                        src={member.avatar}
                        alt={member.name}
                        className="h-14 w-14 rounded-[12px] border border-[var(--border-subtle)] object-cover object-top"
                      />
                    ) : (
                      <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-display text-lg font-bold text-[var(--accent)]">
                        {member.initials}
                      </div>
                    )}

                    <div className="min-w-0">
                      <h3 className="font-display text-xl font-bold text-[var(--text-primary)]">
                        {member.name}
                      </h3>
                      <p className="text-sm text-[var(--text-secondary)]">
                        {member.role}
                      </p>
                    </div>
                  </div>

                  <p className="text-sm leading-6 text-[var(--text-secondary)]">
                    {member.focus}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-2.5 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => navigate(member.route)}
                    className="inline-flex h-10 items-center gap-2 rounded-[10px] bg-[var(--text-primary)] px-4 text-sm font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90"
                  >
                    <FileText size={15} />
                    <span>Open CV Page</span>
                  </button>

                  {member.cvUrl && (
                    <a
                      href={member.cvUrl}
                      download={member.cvFileName}
                      className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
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
                      className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <FaLinkedinIn size={15} />
                    </a>
                  )}

                  {member.githubUrl && (
                    <a
                      href={member.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${member.name} GitHub`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <FaGithub size={15} />
                    </a>
                  )}

                  {member.email && (
                    <a
                      href={`mailto:${member.email}`}
                      aria-label={`Email ${member.name}`}
                      className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                    >
                      <Mail size={15} />
                    </a>
                  )}
                </div>
              </article>
            ))}
          </div>

          {/* Inline CV Previews */}
          <div className="grid gap-6 lg:grid-cols-2">
            <div className="min-w-0 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  {team.hashim.name} — CV Preview
                </h3>
                <button
                  type="button"
                  onClick={() => navigate(EXPO_ROUTES.hashimCv)}
                  className="shrink-0 whitespace-nowrap text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  Full Page
                </button>
              </div>
              <PdfResourceViewer
                url={team.hashim.cvUrl}
                fileName={team.hashim.cvFileName}
                title={`${team.hashim.name} CV`}
                missingTitle={`${team.hashim.name}'s CV not uploaded yet`}
                setupHint={team.hashim.cvSetupHint}
                compact
              />
            </div>

            <div className="min-w-0 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-lg font-semibold text-[var(--text-primary)]">
                  {team.saqlain.name} — CV Preview
                </h3>
                <button
                  type="button"
                  onClick={() => navigate(EXPO_ROUTES.saqlainCv)}
                  className="shrink-0 whitespace-nowrap text-xs font-semibold text-[var(--accent)] hover:underline"
                >
                  Full Page
                </button>
              </div>
              <PdfResourceViewer
                url={team.saqlain.cvUrl}
                fileName={team.saqlain.cvFileName}
                title={`${team.saqlain.name} CV`}
                missingTitle={`${team.saqlain.name}'s CV not uploaded yet`}
                missingDescription="This permanent CV route is ready for Saqlain Mushtaq. Add the PDF to public/Saqlain_Mushtaq_Resume.pdf and update netshareExpoConfig.js to show it here immediately."
                setupHint={team.saqlain.cvSetupHint}
                compact
              />
            </div>
          </div>

          {/* Supervisor Details */}
          <div className="studio-card flex flex-col gap-4 p-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-start gap-3.5">
              <span className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--accent)]">
                <UserCheck size={20} />
              </span>
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Project Supervisor
                </p>
                <h3 className="font-display mt-0.5 text-lg font-bold text-[var(--text-primary)]">
                  {supervisor.name || "Supervisor details to be added"}
                </h3>
                <p className="text-sm text-[var(--text-secondary)]">
                  {[supervisor.title, supervisor.department, supervisor.institution]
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

        {/* Dedicated Permanent QR Code Management Section */}
        <QrManagementSection />
      </div>
    </main>
  );
}
