import { useState } from "react";
import { ChevronDown, ChevronUp, Compass } from "lucide-react";

export default function EngineeringDecisions({ decisions = [] }) {
  const [openId, setOpenId] = useState(decisions[0]?.id || null);

  if (!decisions || decisions.length === 0) return null;

  return (
    <section
      aria-labelledby="engineering-decisions-heading"
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#8B5CF6]">
            Architecture Trade-offs
          </p>
          <h2
            id="engineering-decisions-heading"
            className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-[#F5F5F5]"
          >
            Behind the Engineering
          </h2>
          <p className="mt-2 max-w-2xl text-sm sm:text-base text-[#A1A1AA]">
            Key system design decisions made for reliability, safety, and real-world product constraints.
          </p>
        </div>
      </div>

      <div className="space-y-3.5">
        {decisions.map((decision, idx) => {
          const isOpen = openId === decision.id;

          return (
            <div
              key={decision.id}
              className={`rounded-[18px] border transition-colors ${
                isOpen
                  ? "border-[#8B5CF6]/45 bg-[#0D1017]"
                  : "border-[#242424] bg-[#0A0A0A] hover:border-[#343846]"
              }`}
            >
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? null : decision.id)}
                aria-expanded={isOpen}
                className="flex w-full items-center justify-between gap-4 p-5 sm:p-6 text-left"
              >
                <div className="space-y-1.5 min-w-0">
                  <div className="flex flex-wrap items-center gap-2.5">
                    <span className="inline-flex h-6 w-6 items-center justify-center rounded-full border border-[#8B5CF6]/35 bg-[#8B5CF6]/10 text-[11px] font-semibold text-[#C4B5FD]">
                      0{idx + 1}
                    </span>
                    <span className="text-xs font-medium text-[#A1A1AA]">
                      {decision.tag}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-lg font-semibold text-[#F5F5F5] leading-snug">
                    {decision.title}
                  </h3>
                </div>

                <span
                  aria-hidden="true"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[#242424] bg-[#11151E] text-[#A1A1AA]"
                >
                  {isOpen ? (
                    <ChevronUp className="w-4 h-4 text-[#F5F5F5]" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </span>
              </button>

              {isOpen && (
                <div className="border-t border-white/[0.06] px-5 pb-6 pt-5 sm:px-6 grid gap-5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#38BDF8]">
                      Challenge
                    </div>
                    <p className="text-sm leading-relaxed text-[#D4D4D8]">
                      {decision.challenge}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#8B5CF6]">
                      Chosen Approach
                    </div>
                    <p className="text-sm leading-relaxed text-[#D4D4D8]">
                      {decision.decision}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="text-[11px] font-semibold uppercase tracking-wider text-[#22C55E]">
                      Practical Benefit
                    </div>
                    <p className="text-sm leading-relaxed text-[#A1A1AA]">
                      {decision.benefit}
                    </p>
                  </div>

                  <div className="space-y-1.5">
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#F59E0B]">
                      <Compass className="w-3.5 h-3.5" />
                      <span>Limitations & Trade-offs</span>
                    </div>
                    <p className="text-sm leading-relaxed text-[#A1A1AA]">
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
