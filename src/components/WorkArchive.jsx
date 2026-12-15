import { ArrowLeft, ArrowRight, ArrowUpRight, Smartphone } from "lucide-react";
import { projects, mobileApps } from "../data/portfolioData";
import { useRouter } from "../context/routerStore";

export default function WorkArchive() {
  const { navigate } = useRouter();

  return (
    <main className="bg-[var(--bg-main)] py-14 sm:py-20">
      <div className="container-studio">
        <button
          type="button"
          onClick={() => navigate("/#work")}
          className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)]"
        >
          <ArrowLeft size={15} />
          Back to Home
        </button>

        <header className="mt-8 max-w-2xl">
          <p className="text-sm font-medium text-[var(--accent)]">All Work</p>
          <h1 className="font-display mt-3 text-4xl font-bold text-[var(--text-primary)] sm:text-5xl">
            Web platforms, tools &amp; mobile apps.
          </h1>
          <p className="mt-4 text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
            A complete overview of built platforms, marketplaces, AI workflows,
            and mobile applications.
          </p>
        </header>

        <section className="mt-12 grid gap-6 md:grid-cols-2" aria-label="Web platforms and tools">
          {projects.map((project) => (
            <article
              key={project.slug}
              className="group studio-card flex h-full flex-col justify-between p-6 transition-colors hover:border-[var(--border-strong)]"
            >
              <div>
                <button
                  type="button"
                  onClick={() => navigate(`/work/${project.slug}`)}
                  className="block w-full overflow-hidden rounded-[12px] border border-[var(--border-subtle)] bg-[#050505] text-left"
                >
                  <img
                    src={project.image}
                    alt={`${project.name} preview`}
                    loading="lazy"
                    className="aspect-[16/10] w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                  />
                </button>
                <p className="mt-5 text-sm font-medium text-[var(--accent)]">
                  {project.category}
                </p>
                <h2 className="font-display mt-2 text-2xl font-semibold text-[var(--text-primary)]">
                  {project.name}
                </h2>
                <p className="mt-3 text-base leading-7 text-[var(--text-secondary)]">
                  {project.shortDescription}
                </p>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] pt-4">
                <button
                  type="button"
                  onClick={() => navigate(`/work/${project.slug}`)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]"
                >
                  Explore Project
                  <ArrowRight size={15} />
                </button>
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-sm font-medium text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
                  >
                    Live Website
                    <ArrowUpRight size={14} />
                  </a>
                )}
              </div>
            </article>
          ))}
        </section>

        <section className="mt-16 border-t border-[var(--border-subtle)] pt-12">
          <div className="flex items-center gap-2.5">
            <Smartphone size={18} className="text-[var(--accent)]" />
            <h2 className="font-display text-2xl font-bold text-[var(--text-primary)]">
              Mobile Applications
            </h2>
          </div>

          <div className="mt-6 grid gap-6 md:grid-cols-3">
            {/* NetShare Android Node companion phone mockup */}
            <article className="studio-card flex flex-col justify-between p-6">
              <div>
                <div className="mx-auto max-w-[200px] overflow-hidden rounded-[22px] border border-[#242424] bg-[#050505] p-2">
                  <img
                    src="/projects/netshare-mobile-login.webp"
                    alt="NetShare Node Android app screen"
                    className="aspect-[9/17] w-full rounded-[16px] object-cover object-top"
                  />
                </div>
                <p className="mt-5 text-sm font-medium text-[var(--accent)]">
                  Android Companion
                </p>
                <h3 className="font-display mt-1.5 text-xl font-semibold text-[var(--text-primary)]">
                  NetShare Node App
                </h3>
                <p className="mt-2 text-sm leading-6 text-[var(--text-secondary)]">
                  Android companion inside the NetShare ecosystem for bandwidth
                  controls and earnings tracking.
                </p>
              </div>
              <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                <button
                  type="button"
                  onClick={() => navigate("/work/netshare")}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
                >
                  Explore Project
                  <ArrowRight size={15} />
                </button>
              </div>
            </article>

            {mobileApps.map((app) => (
              <article
                key={app.slug}
                className="studio-card flex flex-col justify-between p-6"
              >
                <div>
                  <p className="text-sm font-medium text-[var(--accent)]">
                    {app.category}
                  </p>
                  <h3 className="font-display mt-2 text-xl font-semibold text-[var(--text-primary)]">
                    {app.name}
                  </h3>
                  <p className="mt-3 text-base leading-7 text-[var(--text-secondary)]">
                    {app.shortDescription}
                  </p>
                </div>
                <div className="mt-5 border-t border-[var(--border-subtle)] pt-4">
                  <button
                    type="button"
                    onClick={() => navigate(`/work/${app.slug}`)}
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] hover:text-[var(--accent)]"
                  >
                    Explore Project
                    <ArrowRight size={15} />
                  </button>
                </div>
              </article>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}
