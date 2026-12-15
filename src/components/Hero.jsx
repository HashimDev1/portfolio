import { ArrowRight, ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { useRouter } from "../context/routerStore";

export default function Hero() {
  const { navigate } = useRouter();
  const prefersReduced = useReducedMotion();

  const fadeUp = prefersReduced
    ? {}
    : {
        initial: { opacity: 0, y: 14 },
        animate: { opacity: 1, y: 0 },
        transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
      };

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-main)]"
    >
      <div className="container-studio py-16 sm:py-20 lg:py-24">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <motion.div {...fadeUp} className="lg:col-span-6">
            <p className="text-base font-medium text-[var(--accent)]">
              Hello, I&apos;m Muhammad Hashim.
            </p>

            <h1 className="font-display mt-4 text-4xl font-bold leading-[1.08] tracking-tight text-[var(--text-primary)] sm:text-5xl lg:text-[3.5rem]">
              I build software that moves your business forward.
            </h1>

            <p className="mt-6 max-w-xl text-base leading-7 text-[var(--text-secondary)] sm:text-lg sm:leading-8">
              Custom websites, mobile applications and intelligent systems built
              around your business needs.
            </p>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a
                href="/#contact"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/#contact");
                }}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] bg-[var(--text-primary)] px-6 text-sm font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                Let&apos;s Build Something
                <ArrowRight size={16} />
              </a>

              <a
                href="/#work"
                onClick={(e) => {
                  e.preventDefault();
                  navigate("/#work");
                }}
                className="inline-flex h-12 items-center justify-center gap-2 rounded-[12px] border border-[var(--border-subtle)] bg-[var(--bg-card)] px-6 text-sm font-semibold text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-[var(--surface-hover)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent)]"
              >
                View My Work
                <ArrowUpRight size={16} />
              </a>
            </div>
          </motion.div>

          <motion.div
            {...(prefersReduced
              ? {}
              : {
                  initial: { opacity: 0, y: 16 },
                  animate: { opacity: 1, y: 0 },
                  transition: { duration: 0.5, delay: 0.08, ease: [0.22, 1, 0.36, 1] },
                })}
            className="lg:col-span-6"
          >
            <div className="overflow-hidden rounded-[20px] border border-[#242424] bg-[#050505]">
              <img
                src="/hero-3d.webp"
                alt="Abstract 3D dark graphite software architecture sculpture with electric blue and violet accents"
                className="aspect-[11/10] w-full object-cover object-center"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
