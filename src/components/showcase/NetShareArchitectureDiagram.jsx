import { useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BarChart3,
  Cloud,
  Database,
  GitBranch,
  Globe,
  SlidersHorizontal,
  Smartphone,
  Sparkles,
} from "lucide-react";

/**
 * Clean 7-stage NetShare architecture workflow diagram.
 * Clearly separates Cloud Infrastructure from Distributed Android Node execution.
 * Responsive: vertical stack on mobile, structured pipeline on desktop.
 */
export default function NetShareArchitectureDiagram({ stages }) {
  const [activeId, setActiveId] = useState("execution");
  const activeStage = stages.find((s) => s.id === activeId) || stages[0];

  const isSelected = (id) => activeId === id;

  const nodeClass = (id) =>
    `flex flex-col items-start gap-2 rounded-[12px] border p-4 text-left transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ns-emerald)] ${
      isSelected(id)
        ? "border-[var(--ns-emerald)] bg-[var(--ns-emerald-soft)]"
        : "border-[var(--ns-border)] bg-[var(--ns-surface)] hover:border-[var(--ns-border-strong)]"
    }`;

  return (
    <div className="space-y-6">
      {/* Diagram Frame */}
      <div className="rounded-[16px] border border-[var(--ns-border)] bg-[var(--ns-surface)] p-4 sm:p-6 lg:p-8">
        {/* Top Row: 01 → 02 → 03 */}
        <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
          <button
            type="button"
            onClick={() => setActiveId("target")}
            className={nodeClass("target")}
          >
            <div className="flex w-full items-center justify-between">
              <span className="font-mono text-[11px] font-medium text-[var(--ns-emerald)]">
                01
              </span>
              <Globe size={15} strokeWidth={1.6} className="text-[var(--ns-text-muted)]" />
            </div>
            <div className="space-y-0.5">
              <p className="font-display text-sm font-semibold text-[var(--ns-text)]">
                Target Website
              </p>
              <p className="text-xs leading-5 text-[var(--ns-text-secondary)]">
                Authorized public URL
              </p>
            </div>
          </button>

          <FlowConnector />

          <button
            type="button"
            onClick={() => setActiveId("config")}
            className={nodeClass("config")}
          >
            <div className="flex w-full items-center justify-between">
              <span className="font-mono text-[11px] font-medium text-[var(--ns-emerald)]">
                02
              </span>
              <SlidersHorizontal
                size={15}
                strokeWidth={1.6}
                className="text-[var(--ns-text-muted)]"
              />
            </div>
            <div className="space-y-0.5">
              <p className="font-display text-sm font-semibold text-[var(--ns-text)]">
                Task Configuration
              </p>
              <p className="text-xs leading-5 text-[var(--ns-text-secondary)]">
                React portal &amp; credit check
              </p>
            </div>
          </button>

          <FlowConnector />

          <button
            type="button"
            onClick={() => setActiveId("selection")}
            className={nodeClass("selection")}
          >
            <div className="flex w-full items-center justify-between">
              <span className="font-mono text-[11px] font-medium text-[var(--ns-emerald)]">
                03
              </span>
              <GitBranch
                size={15}
                strokeWidth={1.6}
                className="text-[var(--ns-text-muted)]"
              />
            </div>
            <div className="space-y-0.5">
              <p className="font-display text-sm font-semibold text-[var(--ns-text)]">
                Execution Selection
              </p>
              <p className="text-xs leading-5 text-[var(--ns-text-secondary)]">
                Express API · SSRF · Queue
              </p>
            </div>
          </button>
        </div>

        {/* Branch Label */}
        <div className="my-4 flex items-center justify-center gap-3">
          <div className="h-px flex-1 bg-[var(--ns-border)]" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ns-border)] bg-[var(--ns-surface-alt)] px-3 py-1 text-[11px] font-medium text-[var(--ns-text-secondary)]">
            <ArrowDown size={12} className="text-[var(--ns-emerald)]" />
            <span>04 · Execution branch</span>
          </span>
          <div className="h-px flex-1 bg-[var(--ns-border)]" />
        </div>

        {/* Dual-Lane Execution Stage 04 — Cloud vs Distributed Nodes */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => setActiveId("execution")}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              setActiveId("execution");
            }
          }}
          className={`grid cursor-pointer gap-3 rounded-[14px] border p-3.5 transition-colors sm:grid-cols-2 sm:gap-4 sm:p-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--ns-emerald)] ${
            isSelected("execution")
              ? "border-[var(--ns-emerald)] bg-[var(--ns-emerald-soft)]"
              : "border-[var(--ns-border)] bg-[var(--ns-surface-alt)] hover:border-[var(--ns-border-strong)]"
          }`}
        >
          <div className="flex flex-col gap-2 rounded-[10px] border border-[var(--ns-border)] bg-[var(--ns-surface)] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ns-text)]">
                <Cloud size={15} strokeWidth={1.6} className="text-[var(--ns-text-muted)]" />
                Cloud Infrastructure
              </span>
              <span className="rounded-full border border-[var(--ns-border)] bg-[var(--ns-surface-alt)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ns-text-secondary)]">
                Server / Fallback
              </span>
            </div>
            <p className="text-xs leading-5 text-[var(--ns-text-secondary)]">
              Executes supported server-side checks and acts as automatic fallback when peer nodes are offline.
            </p>
            <p className="mt-auto pt-1 font-mono text-[11px] text-[var(--ns-text-muted)]">
              Node.js API · BullMQ/Redis (optional) · TLS checks
            </p>
          </div>

          <div className="flex flex-col gap-2 rounded-[10px] border border-[var(--ns-emerald-line)] bg-[var(--ns-surface)] p-4">
            <div className="flex items-center justify-between gap-2">
              <span className="inline-flex items-center gap-2 text-sm font-semibold text-[var(--ns-text)]">
                <Smartphone size={15} strokeWidth={1.6} className="text-[var(--ns-emerald)]" />
                Distributed Nodes
              </span>
              <span className="rounded-full border border-[var(--ns-emerald-line)] bg-[var(--ns-emerald-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--ns-emerald)]">
                Opt-in Regional
              </span>
            </div>
            <p className="text-xs leading-5 text-[var(--ns-text-secondary)]">
              Consenting Android devices run constrained GET-only probes (4s timeout) inside VpnService guardrails.
            </p>
            <p className="mt-auto pt-1 font-mono text-[11px] text-[var(--ns-text-muted)]">
              Socket.IO signaling · WebRTC DataChannel
            </p>
          </div>
        </div>

        {/* Merge Label */}
        <div className="my-4 flex items-center justify-center gap-3">
          <div className="h-px flex-1 bg-[var(--ns-border)]" />
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--ns-border)] bg-[var(--ns-surface-alt)] px-3 py-1 text-[11px] font-medium text-[var(--ns-text-secondary)]">
            <ArrowDown size={12} className="text-[var(--ns-emerald)]" />
            <span>Structured results return</span>
          </span>
          <div className="h-px flex-1 bg-[var(--ns-border)]" />
        </div>

        {/* Bottom Row: 05 → 06 → 07 */}
        <div className="grid gap-3 md:grid-cols-[1fr_auto_1fr_auto_1fr] md:items-stretch">
          <button
            type="button"
            onClick={() => setActiveId("evidence")}
            className={nodeClass("evidence")}
          >
            <div className="flex w-full items-center justify-between">
              <span className="font-mono text-[11px] font-medium text-[var(--ns-emerald)]">
                05
              </span>
              <Database
                size={15}
                strokeWidth={1.6}
                className="text-[var(--ns-text-muted)]"
              />
            </div>
            <div className="space-y-0.5">
              <p className="font-display text-sm font-semibold text-[var(--ns-text)]">
                Evidence Collection
              </p>
              <p className="text-xs leading-5 text-[var(--ns-text-secondary)]">
                MongoDB persistence &amp; 70/30 ledger
              </p>
            </div>
          </button>

          <FlowConnector />

          <button
            type="button"
            onClick={() => setActiveId("analysis")}
            className={nodeClass("analysis")}
          >
            <div className="flex w-full items-center justify-between">
              <span className="font-mono text-[11px] font-medium text-[var(--ns-emerald)]">
                06
              </span>
              <Sparkles
                size={15}
                strokeWidth={1.6}
                className="text-[var(--ns-text-muted)]"
              />
            </div>
            <div className="space-y-0.5">
              <p className="font-display text-sm font-semibold text-[var(--ns-text)]">
                Analysis &amp; Processing
              </p>
              <p className="text-xs leading-5 text-[var(--ns-text-secondary)]">
                Normalization &amp; optional AI brief
              </p>
            </div>
          </button>

          <FlowConnector />

          <button
            type="button"
            onClick={() => setActiveId("reports")}
            className={nodeClass("reports")}
          >
            <div className="flex w-full items-center justify-between">
              <span className="font-mono text-[11px] font-medium text-[var(--ns-emerald)]">
                07
              </span>
              <BarChart3
                size={15}
                strokeWidth={1.6}
                className="text-[var(--ns-text-muted)]"
              />
            </div>
            <div className="space-y-0.5">
              <p className="font-display text-sm font-semibold text-[var(--ns-text)]">
                Findings &amp; Reports
              </p>
              <p className="text-xs leading-5 text-[var(--ns-text-secondary)]">
                Actionable client dashboard
              </p>
            </div>
          </button>
        </div>
      </div>

      {/* Stage Details — open hairline row */}
      <div className="grid gap-5 border-t border-[var(--ns-border)] pt-6 md:grid-cols-12 md:items-start">
        <div className="md:col-span-5">
          <p className="text-xs font-medium text-[var(--ns-emerald)]">
            Stage {activeStage.step} of 07 · Select any stage above
          </p>
          <h3 className="font-display mt-1 text-xl font-semibold text-[var(--ns-text)]">
            {activeStage.label}
          </h3>
          <p className="mt-2 text-sm leading-6 text-[var(--ns-text-secondary)]">
            {activeStage.detail}
          </p>
        </div>

        <ul className="space-y-2.5 md:col-span-7 md:border-l md:border-[var(--ns-border)] md:pl-8">
          {activeStage.notes.map((note, idx) => (
            <li
              key={idx}
              className="flex items-start gap-2.5 text-sm leading-6 text-[var(--ns-text-secondary)]"
            >
              <span
                aria-hidden="true"
                className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--ns-emerald)]"
              />
              <span>{note}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

function FlowConnector() {
  return (
    <div
      aria-hidden="true"
      className="flex items-center justify-center text-[var(--ns-text-muted)]"
    >
      <ArrowRight size={15} className="hidden md:block" />
      <ArrowDown size={14} className="md:hidden" />
    </div>
  );
}
