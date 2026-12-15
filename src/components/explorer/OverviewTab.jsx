import { Check } from "lucide-react";

export default function OverviewTab({ explorer, accentColor }) {
  const { overview } = explorer || {};
  if (!overview) return null;

  return (
    <div className="space-y-12">
      {/* Open Editorial Narrative: What It Does & Who It's For */}
      <div className="grid gap-10 border-b border-[var(--border-subtle)] pb-12 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-7 space-y-4">
          <p
            className="text-sm font-semibold tracking-tight"
            style={{ color: accentColor }}
          >
            What the product does
          </p>
          <p className="text-lg sm:text-xl leading-relaxed text-[var(--text-primary)] font-medium">
            {overview.whatItDoes}
          </p>
        </div>

        <div className="lg:col-span-5 space-y-4 lg:border-l lg:border-[var(--border-subtle)] lg:pl-10">
          <p className="text-sm font-semibold text-[var(--text-muted)]">
            Designed for
          </p>
          <p className="text-base leading-7 text-[var(--text-secondary)]">
            {overview.whoItIsFor}
          </p>
        </div>
      </div>

      {/* Business Problem & Customer Benefits */}
      <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5 space-y-4">
          <h2 className="font-display text-2xl sm:text-[1.75rem] font-bold text-[var(--text-primary)] leading-snug">
            The business problem it addresses
          </h2>
          <p className="text-base sm:text-[17px] leading-7 text-[var(--text-secondary)]">
            {overview.businessProblem}
          </p>
        </div>

        <div className="lg:col-span-7 space-y-5">
          <h2 className="font-display text-2xl sm:text-[1.75rem] font-bold text-[var(--text-primary)] leading-snug">
            Key customer benefits
          </h2>
          <ul className="divide-y divide-[var(--border-subtle)] border-y border-[var(--border-subtle)]">
            {overview.benefits.map((benefit, idx) => (
              <li
                key={idx}
                className="flex items-start gap-3.5 py-4 text-base leading-7 text-[var(--text-primary)]"
              >
                <span
                  aria-hidden="true"
                  className="mt-1 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)]"
                  style={{ color: accentColor }}
                >
                  <Check size={13} strokeWidth={2.5} />
                </span>
                <span>{benefit}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
