import { useState } from "react";
import { ChevronDown, ChevronUp, Layers } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import EngineeringDecisions from "../architecture/EngineeringDecisions";

export default function EngineeringTab({
  project,
  decisions = [],
  accentColor,
}) {
  const [showVerifiedScope, setShowVerifiedScope] = useState(false);

  return (
    <div className="space-y-12">
      {/* 1. Three Project-Specific Engineering Decisions */}
      <EngineeringDecisions decisions={decisions} accentColor={accentColor} />

      {/* 2. Contribution, Stack & Verified Limitations */}
      <section
        aria-labelledby="engineering-contrib-heading"
        className="border-t border-[var(--border-subtle)] pt-10 space-y-8"
      >
        <div className="grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-6 space-y-4">
            <h2
              id="engineering-contrib-heading"
              className="font-display text-2xl font-bold text-[var(--text-primary)]"
            >
              My Contribution
            </h2>
            {Array.isArray(project.contribution) ? (
              <ul className="space-y-3 text-base leading-7 text-[var(--text-secondary)]">
                {project.contribution.map((item, idx) => (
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
            ) : (
              <p className="text-base leading-7 text-[var(--text-secondary)]">
                {project.contribution}
              </p>
            )}
          </div>

          <div className="lg:col-span-6 space-y-6">
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm font-semibold text-[var(--text-primary)]">
                <Layers size={16} style={{ color: accentColor }} />
                <span>Technology Stack</span>
              </div>
              <div className="flex flex-wrap gap-2">
                {project.techStack?.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 py-1.5 text-sm font-medium text-[var(--text-primary)]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {project.architecture && (
              <p className="text-sm sm:text-base leading-7 text-[var(--text-secondary)]">
                {project.architecture}
              </p>
            )}

            <div className="flex flex-wrap items-center gap-3 pt-1">
              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-4 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
                >
                  <FaGithub size={16} />
                  <span>Inspect Source Code</span>
                </a>
              )}

              {project.features?.length > 0 && (
                <button
                  type="button"
                  onClick={() => setShowVerifiedScope((v) => !v)}
                  aria-expanded={showVerifiedScope}
                  className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)]"
                >
                  <span>
                    {showVerifiedScope
                      ? "Hide technical scope"
                      : "Expand verified capabilities"}
                  </span>
                  {showVerifiedScope ? (
                    <ChevronUp size={15} />
                  ) : (
                    <ChevronDown size={15} />
                  )}
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Expandable Verified Capabilities */}
        {showVerifiedScope && project.features?.length > 0 && (
          <div className="studio-card p-6 space-y-3">
            <h3 className="text-sm font-semibold uppercase tracking-wider text-[var(--text-muted)]">
              Verified Implementation Checklist
            </h3>
            <ul className="grid gap-3 sm:grid-cols-2">
              {project.features.map((feat, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm leading-6 text-[var(--text-secondary)]"
                >
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full"
                    style={{ backgroundColor: accentColor }}
                  />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </section>
    </div>
  );
}
