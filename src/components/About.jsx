import { Download, ArrowUpRight, GraduationCap, Award } from "lucide-react";
import { FaGithub } from "react-icons/fa";
import { siteConfig } from "../data/portfolioData";

export default function About() {
  return (
    <section
      id="about"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-main)] py-20 lg:py-24"
    >
      <div className="container-studio">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <div className="overflow-hidden rounded-[18px] border border-[var(--border-subtle)] bg-[var(--bg-card)]">
              <img
                src="/hashim-portrait.webp"
                alt="Muhammad Hashim"
                loading="lazy"
                className="aspect-[4/4.6] w-full object-cover object-top"
              />
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-sm font-medium text-[var(--accent)]">About</p>
            <h2 className="font-display mt-3 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem]">
              Hi, I&apos;m Hashim.
            </h2>

            <div className="mt-6 space-y-4 text-base leading-7 text-[var(--text-secondary)] sm:text-lg sm:leading-8">
              <p>
                I&apos;m a software developer who enjoys turning complex problems
                into simple, practical digital products. I build web
                applications, mobile experiences and AI-powered solutions with a
                focus on usability, reliability and real business needs.
              </p>
              <p>
                I believe good software should make people&apos;s lives easier,
                not more complicated.
              </p>
            </div>

            <div className="mt-8 grid gap-4 border-y border-[var(--border-subtle)] py-5 sm:grid-cols-2">
              <div className="flex items-start gap-3">
                <GraduationCap
                  size={18}
                  className="mt-1 shrink-0 text-[var(--accent)]"
                />
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    BS in Computer Science
                  </p>
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    COMSATS University Islamabad · 2023 – 2027
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3">
                <Award
                  size={18}
                  className="mt-1 shrink-0 text-[var(--accent)]"
                />
                <div>
                  <p className="text-sm font-semibold text-[var(--text-primary)]">
                    Cisco Networking Certificate
                  </p>
                  <p className="mt-0.5 text-sm text-[var(--text-secondary)]">
                    Verified networking &amp; systems credential
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href={siteConfig.github}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-11 items-center gap-2 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-5 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)]"
              >
                <FaGithub size={16} />
                GitHub
                <ArrowUpRight size={15} />
              </a>

              <a
                href={siteConfig.resumeUrl}
                download="Muhammad_Hashim_Professional_Resume.pdf"
                className="inline-flex h-11 items-center gap-2 rounded-[10px] bg-[var(--text-primary)] px-5 text-sm font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90"
              >
                <Download size={16} />
                Download Resume
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
