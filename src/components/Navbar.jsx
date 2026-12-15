import { useState, useEffect } from "react";
import { Menu, X, Sun, Moon, ArrowUpRight, Download } from "lucide-react";
import { useRouter } from "../context/routerStore";
import { useTheme } from "../context/themeStore";
import { siteConfig } from "../data/portfolioData";

const navItems = [
  { label: "Services", target: "/#services" },
  { label: "Work", target: "/#work" },
  { label: "About", target: "/#about" },
  { label: "Contact", target: "/#contact" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { navigate } = useRouter();
  const { theme, toggleTheme } = useTheme();

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleNavClick = (e, target) => {
    e.preventDefault();
    setMobileOpen(false);
    navigate(target);
  };

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-[background-color,border-color] duration-200 ${
        scrolled
          ? "border-b border-[var(--border-subtle)] bg-[var(--nav-bg)] backdrop-blur-xl"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav
        className="container-studio flex h-[72px] items-center justify-between"
        aria-label="Primary Navigation"
      >
        <a
          href="/"
          onClick={(e) => handleNavClick(e, "/")}
          className="font-display text-xl font-bold tracking-tight text-[var(--text-primary)] transition-opacity hover:opacity-85 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
        >
          {siteConfig.brand}
          <span className="text-[var(--accent)]">.</span>
        </a>

        <div className="hidden items-center gap-6 lg:gap-8 md:flex">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.target}
              onClick={(e) => handleNavClick(e, item.target)}
              className="text-sm font-medium text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--accent)]"
            >
              {item.label}
            </a>
          ))}
        </div>

        <div className="hidden items-center gap-2.5 md:flex">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <a
            href={siteConfig.resumeUrl}
            download="Muhammad_Hashim_Professional_Resume.pdf"
            aria-label="Download Muhammad Hashim CV PDF"
            className="inline-flex h-10 items-center gap-1.5 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-3.5 text-sm font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            <Download size={15} className="text-[var(--accent)]" />
            <span>CV</span>
          </a>

          <a
            href="/#contact"
            onClick={(e) => handleNavClick(e, "/#contact")}
            className="inline-flex h-10 items-center gap-1.5 rounded-[10px] bg-[var(--text-primary)] px-4 text-sm font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
          >
            Let&apos;s Talk
            <ArrowUpRight size={15} />
          </a>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              theme === "dark" ? "Switch to light theme" : "Switch to dark theme"
            }
            className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)]"
          >
            {theme === "dark" ? <Sun size={16} /> : <Moon size={16} />}
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-primary)]"
          >
            {mobileOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-card)] md:hidden">
          <div className="container-studio flex flex-col gap-1 py-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.target}
                onClick={(e) => handleNavClick(e, item.target)}
                className="rounded-[10px] px-3 py-3 text-base font-medium text-[var(--text-secondary)] transition-colors hover:bg-[var(--bg-elevated)] hover:text-[var(--text-primary)]"
              >
                {item.label}
              </a>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2.5">
              <a
                href={siteConfig.resumeUrl}
                download="Muhammad_Hashim_Professional_Resume.pdf"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-11 items-center justify-center gap-2 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-4 text-sm font-medium text-[var(--text-primary)]"
              >
                <Download size={15} className="text-[var(--accent)]" />
                <span>Download CV</span>
              </a>

              <a
                href="/#contact"
                onClick={(e) => handleNavClick(e, "/#contact")}
                className="inline-flex h-11 items-center justify-center gap-1.5 rounded-[10px] bg-[var(--text-primary)] px-4 text-sm font-semibold text-[var(--bg-main)]"
              >
                Let&apos;s Talk
                <ArrowUpRight size={15} />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
