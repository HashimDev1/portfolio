import { ArrowRight, ArrowDown } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Discover",
    description: "Align on your goals, customers, and scope.",
  },
  {
    number: "02",
    title: "Design",
    description: "Shape clear user flows and system structure.",
  },
  {
    number: "03",
    title: "Develop",
    description: "Build and test iteratively with regular previews.",
  },
  {
    number: "04",
    title: "Launch",
    description: "Deploy smoothly with clean handoff and support.",
  },
];

export default function Process() {
  return (
    <section
      id="process"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-secondary)] py-20 lg:py-24"
    >
      <div className="container-studio">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--accent)]">Process</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            From idea to reality.
          </h2>
        </div>

        <div className="mt-12 grid gap-8 md:grid-cols-4 md:gap-6">
          {steps.map((step, index) => (
            <div key={step.title} className="relative flex flex-col">
              <div className="flex items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-card)] text-sm font-semibold text-[var(--accent)]">
                  {step.number}
                </span>

                {index < steps.length - 1 && (
                  <>
                    <div
                      className="hidden h-px flex-1 bg-[var(--border-subtle)] md:block"
                      aria-hidden="true"
                    />
                    <ArrowRight
                      size={15}
                      className="hidden shrink-0 text-[var(--text-muted)] md:block"
                      aria-hidden="true"
                    />
                  </>
                )}
              </div>

              <h3 className="font-display mt-5 text-2xl font-semibold text-[var(--text-primary)]">
                {step.title}
              </h3>

              <p className="mt-2 text-base leading-7 text-[var(--text-secondary)]">
                {step.description}
              </p>

              {index < steps.length - 1 && (
                <ArrowDown
                  size={16}
                  className="mt-5 text-[var(--text-muted)] md:hidden"
                  aria-hidden="true"
                />
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
