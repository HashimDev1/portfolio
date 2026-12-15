import { useState } from "react";
import { ArrowRight, ChevronDown, ChevronUp, Cpu, Link2 } from "lucide-react";
import { STATUS_META } from "../../data/projectArchitectures";

export default function NodeInspector({
  node,
  edges = [],
  nodesById = {},
  onSelectNode,
  accentColor,
}) {
  const [expanded, setExpanded] = useState(true);

  if (!node) return null;

  const statusMeta = STATUS_META[node.status] || STATUS_META.implemented;
  const connected = edges
    .filter((edge) => edge.from === node.id || edge.to === node.id)
    .map((edge) => {
      const targetId = edge.from === node.id ? edge.to : edge.from;
      const targetNode = nodesById[targetId];
      if (!targetNode) return null;
      return {
        id: edge.id,
        direction: edge.from === node.id ? "Sends to" : "Receives from",
        target: targetNode,
      };
    })
    .filter(Boolean);

  return (
    <aside
      aria-label="Selected component details"
      className="rounded-[18px] border border-[var(--arch-border)] bg-[var(--arch-surface)] p-5 flex flex-col justify-between gap-4"
    >
      <div className="space-y-3.5">
        <div className="flex flex-wrap items-start justify-between gap-2.5">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span
                className="inline-flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider"
                style={{ color: accentColor }}
              >
                <Cpu className="w-3.5 h-3.5" />
                {node.role}
              </span>
              <span className="text-[var(--text-muted)]">·</span>
              <span className="text-xs text-[var(--text-secondary)]">
                {node.protocol}
              </span>
            </div>
            <h3 className="font-display text-lg font-bold text-[var(--text-primary)]">
              {node.label}
            </h3>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-[11px] font-medium text-[var(--text-primary)] shrink-0">
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: statusMeta.dotColor }}
            />
            {statusMeta.label}
          </span>
        </div>

        <p className="text-sm leading-relaxed text-[var(--text-secondary)]">
          {node.summary}
        </p>

        {node.responsibilities?.length > 0 && (
          <div className="border-t border-[var(--border-subtle)] pt-3">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="flex w-full items-center justify-between py-1 text-left text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)] hover:text-[var(--text-primary)] transition-colors"
            >
              <span>Responsibilities ({node.responsibilities.length})</span>
              {expanded ? (
                <ChevronUp className="w-4 h-4" />
              ) : (
                <ChevronDown className="w-4 h-4" />
              )}
            </button>

            {expanded && (
              <ul className="mt-2 space-y-1.5">
                {node.responsibilities.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[var(--text-secondary)]"
                  >
                    <span
                      className="mt-1.5 h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: accentColor }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {connected.length > 0 && (
        <div className="border-t border-[var(--border-subtle)] pt-3.5 space-y-2">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[var(--text-muted)]">
            <Link2 className="w-3.5 h-3.5" />
            <span>Connected components</span>
          </div>
          <div className="flex flex-wrap gap-1.5">
            {connected.map((conn) => (
              <button
                key={conn.id}
                type="button"
                onClick={() => onSelectNode(conn.target.id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-elevated)] px-2.5 py-1 text-xs text-[var(--text-secondary)] hover:border-[var(--border-strong)] hover:text-[var(--text-primary)] transition-colors"
              >
                <span className="text-[var(--text-muted)]">{conn.direction}</span>
                <span className="font-medium text-[var(--text-primary)]">
                  {conn.target.label}
                </span>
                <ArrowRight className="w-3 h-3" style={{ color: accentColor }} />
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
