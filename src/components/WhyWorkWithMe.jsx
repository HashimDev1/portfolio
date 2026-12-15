const commitments = [
  {
    title: "Business First",
    description: "Solutions built around your goals.",
  },
  {
    title: "End-to-End Delivery",
    description: "From initial idea to deployment.",
  },
  {
    title: "Clear Communication",
    description: "Know what is being built and why.",
  },
];

export default function WhyWorkWithMe() {
  return (
    <section
      id="why-work-with-me"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-main)] py-20 lg:py-24"
    >
      <div className="container-studio">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            More than just writing code.
          </h2>
          <p className="mt-4 text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
            I focus on understanding your business and building software that
            serves a real purpose.
          </p>
        </div>

        <div className="mt-12 grid gap-8 border-t border-[var(--border-subtle)] pt-10 md:grid-cols-3 md:gap-10">
          {commitments.map((item, idx) => (
            <div key={item.title} className="space-y-2.5">
              <span className="inline-block text-sm font-medium text-[var(--accent)]">
                0{idx + 1}
              </span>
              <h3 className="font-display text-2xl font-semibold text-[var(--text-primary)]">
                {item.title}
              </h3>
              <p className="text-base leading-7 text-[var(--text-secondary)]">
                {item.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
