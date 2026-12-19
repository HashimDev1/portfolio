import { ArrowLeft, Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import {
  EXPO_ROUTES,
  netshareExpoConfig,
} from "../../data/netshareExpoConfig";
import { useRouter } from "../../context/routerStore";
import PdfResourceViewer from "./PdfResourceViewer";

export default function ExpoCvPage({ memberId }) {
  const { navigate } = useRouter();
  const member = netshareExpoConfig.team[memberId];

  if (!member) {
    return (
      <main className="bg-[var(--bg-main)] py-20 text-[var(--text-primary)]">
        <div className="container-studio text-center space-y-5">
          <h1 className="font-display text-3xl font-bold">CV page not found</h1>
          <button
            type="button"
            onClick={() => navigate(EXPO_ROUTES.hub)}
            className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[var(--text-primary)] px-5 text-sm font-semibold text-[var(--bg-main)]"
          >
            <ArrowLeft size={16} />
            <span>Back to NetShare</span>
          </button>
        </div>
      </main>
    );
  }

  return (
    <main className="bg-[var(--bg-main)] text-[var(--text-primary)] py-3 sm:py-10">
      <div className="mx-auto w-full max-w-[var(--max-content)] px-3.5 sm:px-7 lg:px-8 space-y-3 sm:space-y-6">
        <div className="flex items-center justify-between">
          <button
            type="button"
            onClick={() => navigate(EXPO_ROUTES.hub)}
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
          >
            <ArrowLeft size={14} />
            <span>Back to NetShare</span>
          </button>
          <span className="text-[11px] font-semibold uppercase tracking-wider text-[var(--accent)] sm:hidden">
            CV
          </span>
        </div>

        <header className="flex flex-col justify-between gap-3 sm:gap-5 border-b border-[var(--border-subtle)] pb-3.5 sm:pb-6 sm:flex-row sm:items-end">
          <div className="flex items-center gap-3 sm:gap-4">
            {member.avatar ? (
              <img
                src={member.avatar}
                alt={member.name}
                className="h-12 w-12 sm:h-16 sm:w-16 shrink-0 rounded-[10px] sm:rounded-[14px] border border-[var(--border-subtle)] object-cover object-top"
              />
            ) : (
              <div className="flex h-12 w-12 sm:h-16 sm:w-16 shrink-0 items-center justify-center rounded-[10px] sm:rounded-[14px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] font-display text-lg sm:text-xl font-bold text-[var(--accent)]">
                {member.initials}
              </div>
            )}

            <div className="min-w-0">
              <p className="hidden sm:block text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                NetShare Career Expo · Curriculum Vitae
              </p>
              <h1 className="font-display text-xl sm:mt-1 sm:text-4xl font-bold leading-tight text-[var(--text-primary)] truncate">
                {member.name}
              </h1>
              <p className="mt-0.5 text-xs sm:mt-1 sm:text-base text-[var(--text-secondary)] truncate">
                {member.role}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 sm:flex-wrap sm:gap-2.5">
            {member.linkedinUrl && (
              <a
                href={member.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 flex-1 sm:flex-none sm:h-10 items-center justify-center gap-1.5 sm:gap-2 rounded-[9px] sm:rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 sm:px-4 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                <FaLinkedinIn size={13} className="shrink-0 text-[var(--accent)]" />
                <span>LinkedIn</span>
              </a>
            )}
            {member.githubUrl && (
              <a
                href={member.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-9 flex-1 sm:flex-none sm:h-10 items-center justify-center gap-1.5 sm:gap-2 rounded-[9px] sm:rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 sm:px-4 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                <FaGithub size={14} className="shrink-0" />
                <span>GitHub</span>
              </a>
            )}
            {member.email && (
              <a
                href={`mailto:${member.email}`}
                className="inline-flex h-9 flex-1 sm:flex-none sm:h-10 items-center justify-center gap-1.5 sm:gap-2 rounded-[9px] sm:rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-2.5 sm:px-4 text-xs sm:text-sm font-medium text-[var(--text-primary)] hover:border-[var(--border-strong)]"
              >
                <Mail size={13} className="shrink-0" />
                <span>Email</span>
              </a>
            )}
          </div>
        </header>

        <PdfResourceViewer
          url={member.cvUrl}
          fileName={member.cvFileName}
          title={`${member.name} — CV (PDF)`}
          missingTitle={`${member.name}'s CV not uploaded yet`}
          missingDescription={`This permanent route (${member.route}) is live and ready. Add the PDF file and update \`team.${member.id}.cvUrl\` in src/data/netshareExpoConfig.js to publish it here without changing the QR code.`}
          setupHint={member.cvSetupHint}
        />
      </div>
    </main>
  );
}
