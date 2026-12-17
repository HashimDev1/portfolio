import { useState } from "react";
import {
  Mail,
  Send,
  CheckCircle2,
  AlertCircle,
  Copy,
  Check,
  ExternalLink,
  X,
} from "lucide-react";
import { siteConfig } from "../data/portfolioData";

const INITIAL_FORM = {
  name: "",
  email: "",
  description: "",
  website: "",
};

export default function Contact({ preselectedService, onClearService }) {
  const [form, setForm] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle"); // idle | submitting | success | error
  const [serverMessage, setServerMessage] = useState("");
  const [copiedEmail, setCopiedEmail] = useState(false);

  const validate = () => {
    const nextErrors = {};
    if (!form.name.trim() || form.name.trim().length < 2) {
      nextErrors.name = "Please enter your name.";
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (!form.description.trim() || form.description.trim().length < 20) {
      nextErrors.description =
        "Please share a brief description of at least 20 characters.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const buildMailtoHref = () => {
    const topic = preselectedService || "Software Project";
    const subject = encodeURIComponent(
      `${topic} Inquiry — ${form.name || "Client"}`
    );
    const body = encodeURIComponent(
      [
        `Name: ${form.name}`,
        `Email: ${form.email}`,
        preselectedService ? `Service Interest: ${preselectedService}` : null,
        "",
        "Project Description:",
        form.description,
      ]
        .filter(Boolean)
        .join("\n")
    );
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (status === "submitting") return;
    if (!validate()) return;

    setStatus("submitting");
    setServerMessage("");

    const controller = new AbortController();
    const timeoutId = window.setTimeout(() => controller.abort(), 15000);

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Accept: "application/json",
        },
        body: JSON.stringify({
          name: form.name.trim(),
          email: form.email.trim(),
          message: form.description.trim(),
          website: form.website,
          serviceInterest: preselectedService || "",
        }),
        signal: controller.signal,
      });

      const contentType = response.headers.get("content-type") || "";
      if (!contentType.includes("application/json")) {
        throw new Error(
          "Contact API is unavailable right now. Please email me directly below."
        );
      }

      const payload = await response.json().catch(() => ({}));

      if (!response.ok || payload.ok !== true) {
        throw new Error(
          payload.error ||
            payload.message ||
            "Unable to deliver this inquiry right now."
        );
      }

      setStatus("success");
      setServerMessage(
        payload.message ||
          "Your message has been sent. I respond personally within one business day."
      );
      setForm(INITIAL_FORM);
      setErrors({});
    } catch (err) {
      setStatus("error");
      setServerMessage(
        err?.name === "AbortError"
          ? "Request timed out while sending. Please try again or email me directly below."
          : err?.message ||
              "Unable to submit through the form right now. Please email me directly below."
      );
    } finally {
      window.clearTimeout(timeoutId);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(siteConfig.email);
      setCopiedEmail(true);
      setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const inputClasses =
    "mt-2 w-full rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-main)] px-4 py-3 text-base text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors focus:border-[var(--accent)] focus:outline-none";

  return (
    <section id="contact" className="bg-[var(--bg-secondary)] py-20 lg:py-24">
      <div className="container-studio">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-12">
          <div className="lg:col-span-5">
            <p className="text-sm font-medium text-[var(--accent)]">Contact</p>
            <h2 className="font-display mt-3 text-3xl font-bold text-[var(--text-primary)] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.12]">
              Let&apos;s build something meaningful.
            </h2>
            <p className="mt-4 text-base leading-7 text-[var(--text-secondary)] sm:text-lg">
              Tell me about your idea, business challenge or existing project.
              We can figure out the right solution together.
            </p>

            <div className="mt-8 border-t border-[var(--border-subtle)] pt-6">
              <p className="text-sm text-[var(--text-muted)]">
                Prefer direct email?
              </p>
              <div className="mt-2.5 flex items-center gap-3">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="inline-flex items-center gap-2 text-base font-medium text-[var(--text-primary)] transition-colors hover:text-[var(--accent)]"
                >
                  <Mail size={17} className="text-[var(--accent)]" />
                  {siteConfig.email}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-8 w-8 items-center justify-center rounded-[8px] border border-[var(--border-subtle)] bg-[var(--bg-card)] text-[var(--text-secondary)] transition-colors hover:border-[var(--border-strong)] hover:text-[var(--text-primary)]"
                >
                  {copiedEmail ? <Check size={14} /> : <Copy size={14} />}
                </button>
              </div>
              <p className="mt-2 text-sm text-[var(--text-secondary)]">
                {siteConfig.location} · {siteConfig.phone}
              </p>
            </div>
          </div>

          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="studio-card relative p-6 sm:p-8"
            >
              {/* Hidden honeypot input for automated bot filtering */}
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  left: "-9999px",
                  width: "1px",
                  height: "1px",
                  overflow: "hidden",
                  opacity: 0,
                  pointerEvents: "none",
                }}
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  name="website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={form.website}
                  onChange={(e) =>
                    setForm({ ...form, website: e.target.value })
                  }
                />
              </div>
              {preselectedService && (
                <div className="mb-5 flex items-center justify-between gap-2 rounded-[10px] border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-3.5 py-2 text-sm text-[var(--text-secondary)]">
                  <span>
                    Service focus:{" "}
                    <strong className="font-medium text-[var(--text-primary)]">
                      {preselectedService}
                    </strong>
                  </span>
                  {onClearService && (
                    <button
                      type="button"
                      onClick={onClearService}
                      aria-label="Clear selected service"
                      className="text-[var(--text-muted)] hover:text-[var(--text-primary)]"
                    >
                      <X size={15} />
                    </button>
                  )}
                </div>
              )}

              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-sm font-medium text-[var(--text-secondary)]"
                  >
                    Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={form.name}
                    onChange={(e) => {
                      setForm({ ...form, name: e.target.value });
                      if (errors.name) setErrors({ ...errors, name: undefined });
                    }}
                    placeholder="Your name"
                    className={inputClasses}
                  />
                  {errors.name && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-sm font-medium text-[var(--text-secondary)]"
                  >
                    Email
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={(e) => {
                      setForm({ ...form, email: e.target.value });
                      if (errors.email) setErrors({ ...errors, email: undefined });
                    }}
                    placeholder="you@company.com"
                    className={inputClasses}
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-description"
                  className="block text-sm font-medium text-[var(--text-secondary)]"
                >
                  Project description
                </label>
                <textarea
                  id="contact-description"
                  name="description"
                  rows={5}
                  value={form.description}
                  onChange={(e) => {
                    setForm({ ...form, description: e.target.value });
                    if (errors.description) {
                      setErrors({ ...errors, description: undefined });
                    }
                  }}
                  placeholder="Share what you want to build, improve, or automate..."
                  className={`${inputClasses} resize-y`}
                />
                {errors.description && (
                  <p className="mt-1.5 text-xs text-rose-600 dark:text-rose-400">
                    {errors.description}
                  </p>
                )}
              </div>

              {status === "success" && (
                <div
                  role="status"
                  className="mt-5 flex items-start gap-3 rounded-[12px] border border-emerald-500/35 bg-emerald-500/10 p-4 text-sm text-emerald-700 dark:text-emerald-300"
                >
                  <CheckCircle2 size={18} className="mt-0.5 shrink-0" />
                  <p>{serverMessage}</p>
                </div>
              )}

              {status === "error" && (
                <div
                  role="alert"
                  className="mt-5 space-y-3 rounded-[12px] border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-700 dark:text-rose-300"
                >
                  <div className="flex items-start gap-3">
                    <AlertCircle size={18} className="mt-0.5 shrink-0" />
                    <p>{serverMessage}</p>
                  </div>
                  <div className="pl-7">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-1.5 rounded-[8px] border border-rose-500/30 bg-rose-500/15 px-3 py-1.5 text-xs font-semibold text-[var(--text-primary)] hover:bg-rose-500/25"
                    >
                      Open in Email App
                      <ExternalLink size={13} />
                    </a>
                  </div>
                </div>
              )}

              <div className="mt-6 flex justify-end">
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-[10px] bg-[var(--text-primary)] px-6 text-sm font-semibold text-[var(--bg-main)] transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto"
                >
                  {status === "submitting" ? (
                    <>
                      <span
                        className="h-4 w-4 animate-spin rounded-full border-2 border-current border-t-transparent"
                        aria-hidden="true"
                      />
                      Sending...
                    </>
                  ) : (
                    <>
                      Send Message
                      <Send size={15} />
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
