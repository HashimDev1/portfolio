import { ArrowUpRight } from "lucide-react";
import { motion, useReducedMotion } from "framer-motion";
import { services } from "../data/portfolioData";
import { useRouter } from "../context/routerStore";

export default function Services({ onSelectService }) {
  const { navigate } = useRouter();
  const prefersReduced = useReducedMotion();

  const handleDiscuss = (e, serviceTitle) => {
    e.preventDefault();
    if (onSelectService) {
      onSelectService(serviceTitle);
    }
    navigate("/#contact");
  };

  return (
    <section
      id="services"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-main)] py-20 lg:py-24"
    >
      <div className="container-studio">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-[var(--accent)]">Services</p>
          <h2 className="font-display mt-3 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
            The right software for your business.
          </h2>
        </div>

        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {services.map((service, index) => (
            <motion.article
              key={service.id}
              {...(prefersReduced
                ? {}
                : {
                    initial: { opacity: 0, y: 14 },
                    whileInView: { opacity: 1, y: 0 },
                    viewport: { once: true, margin: "-40px" },
                    transition: { duration: 0.4, delay: index * 0.06 },
                  })}
              className="group studio-card flex h-full flex-col justify-between p-6 transition-colors hover:border-[var(--border-strong)]"
            >
              <div>
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-[12px] border border-[#242424] bg-[#0a0a0a]">
                  <img
                    src={service.image}
                    alt={service.title}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </div>

                <h3 className="font-display mt-6 text-2xl font-semibold text-[var(--text-primary)]">
                  {service.title}
                </h3>

                <p className="mt-3 text-base leading-7 text-[var(--text-secondary)]">
                  {service.description}
                </p>

                <p className="mt-4 text-sm font-medium text-[var(--text-muted)]">
                  {service.capabilities}
                </p>
              </div>

              <div className="mt-6 border-t border-[var(--border-subtle)] pt-4">
                <a
                  href="/#contact"
                  onClick={(e) => handleDiscuss(e, service.title)}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--text-primary)] transition-colors group-hover:text-[var(--accent)]"
                >
                  Discuss Service
                  <ArrowUpRight
                    size={15}
                    className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </a>
              </div>
            </motion.article>
          ))}
        </div>

        <p className="mt-10 text-base text-[var(--text-secondary)]">
          Already have a product? I can also help improve, maintain and extend
          your existing software.
        </p>
      </div>
    </section>
  );
}
