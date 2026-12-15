import { Mail } from "lucide-react";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { useRouter } from "../context/routerStore";
import { siteConfig } from "../data/portfolioData";

export default function Footer() {
  const { navigate } = useRouter();

  return (
    <footer className="border-t border-[var(--border-subtle)] bg-[var(--bg-main)] py-12">
      <div className="container-studio">
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-center">
          <div>
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                navigate("/");
              }}
              className="font-display text-lg font-bold text-[var(--text-primary)]"
            >
              {siteConfig.brand}
              <span className="text-[var(--accent)]">.</span>
            </a>
            <p className="mt-2 max-w-sm text-sm text-[var(--text-secondary)]">
              Websites, mobile applications, and intelligent software built
              around real business needs.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm text-[var(--text-secondary)]">
            <a
              href="/#services"
              onClick={(e) => {
                e.preventDefault();
                navigate("/#services");
              }}
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              Services
            </a>
            <a
              href="/#work"
              onClick={(e) => {
                e.preventDefault();
                navigate("/#work");
              }}
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              Work
            </a>
            <a
              href="/#about"
              onClick={(e) => {
                e.preventDefault();
                navigate("/#about");
              }}
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              About
            </a>
            <a
              href="/#contact"
              onClick={(e) => {
                e.preventDefault();
                navigate("/#contact");
              }}
              className="transition-colors hover:text-[var(--text-primary)]"
            >
              Contact
            </a>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={siteConfig.github}
              target="_blank"
              rel="noreferrer"
              aria-label="GitHub"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <FaGithub size={15} />
            </a>
            <a
              href={siteConfig.linkedin}
              target="_blank"
              rel="noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <FaLinkedinIn size={15} />
            </a>
            <a
              href={`mailto:${siteConfig.email}`}
              aria-label="Email"
              className="inline-flex h-9 w-9 items-center justify-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
            >
              <Mail size={15} />
            </a>
          </div>
        </div>

        <div className="mt-8 flex flex-col justify-between gap-2 border-t border-[var(--border-subtle)] pt-6 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Muhammad Hashim. All rights reserved.</p>
          <p>{siteConfig.location}</p>
        </div>
      </div>
    </footer>
  );
}
