import { useState } from "react";
import { ChevronDown, ChevronUp, Compass } from "lucide-react";

export default function EngineeringDecisions({ decisions = [], accentColor }) {
  const [openId, setOpenId] = useState(decisions[0]?.id || null);

  if (!decisions || decisions.length === 0) return null;

  return (
    <section
      aria-labelledby="engineering-decisions-heading"
      className="space-y-6"
    >
      <div>
        <h2
          id="engineering-decisions-heading"
          className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-[var(--text-primary)]"
        >
          Key Engineering Decisions
        </h2>
        <p className="mt-2 max-w-2xl text-base text-[var(--text-secondary)]">
          System design trade-offs chosen for reliability, maintainability, and real product constraints.
        </p>
      </div>

      <div className="space-y-3.5">
        {decisions.map((decision, idx) => {
          const isOpen = openId === decision.id;

          return (
            <div
              key={decision.id}
              style={isOpen ? { borderColor: accentColor } : undefined}
              className="studio-card transition-colors"
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : decision.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span
                      className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-xs font-semibold text-[var(--text-primary)]"
                      style={{ color: accentColor }}
                    >
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-medium text-[var(--text-muted)]">
                      {decision.tag}
                    </span>
                  </div>
                  <h3 className="font-display text-lg font-semibold text-[var(--text-primary)] leading-snug">
                    {decision.title}
                  </h3>
                </div>

                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] text-[var(--text-secondary)]"
                >
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[var(--text-primary)]" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-[var(--border-subtle)] px-5 pb-6 pt-5 sm:px-6 grid gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <div
                      className="text-xs font-semibold uppercase tracking-wider"
                      style={{ color: accentColor }}
                    >
                      Challenge
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                      {decision.challenge}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-violet)]">
                      Chosen Approach
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                      {decision.decision}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-xs font-semibold uppercase tracking-wider text-emerald-600 dark:text-emerald-400">
                      Practical Benefit
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                      {decision.benefit}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                      <Compass className="w-3.5 h-3.5" />
                      <span>Limitations & Trade-offs</span>
                    </div>
                    <p className="text-sm sm:text-base leading-relaxed text-[var(--text-secondary)]">
                      {decision.tradeOff}
                    </p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </section>
  );
}
