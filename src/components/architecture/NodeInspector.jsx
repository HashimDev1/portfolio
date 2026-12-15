import { useState } from "react";
import { ArrowRight, ChevronDown, ChevronUp, Cpu, Link2 } from "lucide-react";
import { STATUS_META } from "../../data/projectArchitectures";

export default function NodeInspector({
  node,
  edges = [],
  nodesById = {},
  onSelectNode,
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
        edgeLabel: edge.label,
        target: targetNode,
      };
    })
    .filter(Boolean);

  return (
    <aside
      aria-label="Selected component details"
      className="rounded-[18px] border border-[#242834] bg-[#11151E] p-5 sm:p-6 flex flex-col justify-between gap-5"
    >
      <div className="space-y-4">
        {/* Component Header */}
        <div className="flex flex-wrap items-start justify-between gap-3">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 text-[11px] font-medium uppercase tracking-wider text-[#38BDF8]">
                <Cpu className="w-3.5 h-3.5" />
                {node.role}
              </span>
              <span className="text-[#3F3F46]">·</span>
              <span className="text-xs text-[#A1A1AA]">{node.protocol}</span>
            </div>
            <h3 className="text-lg sm:text-xl font-semibold text-[#F5F5F5]">
              {node.label}
            </h3>
          </div>

          <span
            className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 text-[11px] font-medium shrink-0"
            style={{
              backgroundColor: statusMeta.bg,
              color: statusMeta.textColor,
              border: `1px solid ${statusMeta.border}`,
            }}
          >
            <span
              className="h-1.5 w-1.5 rounded-full"
              style={{ backgroundColor: statusMeta.dotColor }}
            />
            {statusMeta.label}
          </span>
        </div>

        {/* Concise Purpose */}
        <p className="text-sm leading-relaxed text-[#D4D4D8]">{node.summary}</p>

        {/* Expandable Responsibilities */}
        {node.responsibilities?.length > 0 && (
          <div className="border-t border-white/[0.06] pt-3">
            <button
              type="button"
              onClick={() => setExpanded((prev) => !prev)}
              aria-expanded={expanded}
              className="flex w-full items-center justify-between py-1 text-left text-xs font-semibold uppercase tracking-wider text-[#A1A1AA] hover:text-white transition-colors"
            >
              <span>Responsibilities & Safeguards ({node.responsibilities.length})</span>
              {expanded ? (
                <ChevronUp className="w-4 h-4 text-[#A1A1AA]" />
              ) : (
                <ChevronDown className="w-4 h-4 text-[#A1A1AA]" />
              )}
            </button>

            {expanded && (
              <ul className="mt-2.5 space-y-2">
                {node.responsibilities.map((item, idx) => (
                  <li
                    key={idx}
                    className="flex items-start gap-2.5 text-xs sm:text-sm leading-relaxed text-[#A1A1AA]"
                  >
                    <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-[#38BDF8] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </div>

      {/* Relationships */}
      {connected.length > 0 && (
        <div className="border-t border-white/[0.06] pt-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-wider text-[#71717A]">
            <Link2 className="w-3.5 h-3.5" />
            <span>Connected Components (click to inspect)</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {connected.map((conn) => (
              <button
                key={conn.id}
                type="button"
                onClick={() => onSelectNode(conn.target.id)}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#262B38] bg-[#0B0E14] px-3 py-1.5 text-xs text-[#D4D4D8] hover:border-[#38BDF8]/60 hover:text-white transition-colors"
              >
                <span className="text-[#71717A]">{conn.direction}</span>
                <span className="font-medium text-[#F5F5F5]">{conn.target.label}</span>
                <ArrowRight className="w-3 h-3 text-[#38BDF8]" />
              </button>
            ))}
          </div>
        </div>
      )}
    </aside>
  );
}
