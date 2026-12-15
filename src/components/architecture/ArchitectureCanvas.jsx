import { motion, useReducedMotion } from "framer-motion";
import { ArrowDown, ArrowRight, CircleDot } from "lucide-react";
import { EDGE_KIND_META, STATUS_META } from "../../data/projectArchitectures";

const CANVAS_W = 980;
const CANVAS_H = 460;

/**
 * Generates a smooth cubic Bezier curve between two node centers so edges never
 * look like rigid boxy boxes or overlapping straight lines.
 */
function buildEdgePath(fromNode, toNode, edgeIndex = 0) {
  const dx = toNode.x - fromNode.x;
  const dy = toNode.y - fromNode.y;

  // Slightly curve feedback loops (right-to-left edges) downward/upward for readability
  if (dx < -40) {
    const arcLift = dy >= 0 ? 78 : -78;
    const cx1 = fromNode.x - 40;
    const cy1 = fromNode.y + arcLift;
    const cx2 = toNode.x + 40;
    const cy2 = toNode.y + arcLift;
    return {
      d: `M ${fromNode.x} ${fromNode.y} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${toNode.x} ${toNode.y}`,
      labelX: (fromNode.x + toNode.x) / 2,
      labelY: (fromNode.y + toNode.y) / 2 + arcLift * 0.72,
    };
  }

  const c1x = fromNode.x + dx * 0.45;
  const c1y = fromNode.y + dy * 0.08;
  const c2x = toNode.x - dx * 0.45;
  const c2y = toNode.y - dy * 0.08;

  // Place label at curve parameter t (staggering fan-out diagonals slightly so pills never bunch)
  const isDiagonal = Math.abs(dy) >= 40 && Math.abs(dx) >= 40;
  const t = isDiagonal ? (edgeIndex % 2 === 0 ? 0.56 : 0.44) : 0.5;
  const u = 1 - t;
  const px =
    u * u * u * fromNode.x +
    3 * u * u * t * c1x +
    3 * u * t * t * c2x +
    t * t * t * toNode.x;
  const py =
    u * u * u * fromNode.y +
    3 * u * u * t * c1y +
    3 * u * t * t * c2y +
    t * t * t * toNode.y;

  return {
    d: `M ${fromNode.x} ${fromNode.y} C ${c1x} ${c1y}, ${c2x} ${c2y}, ${toNode.x} ${toNode.y}`,
    labelX: px,
    labelY: py - (Math.abs(dy) < 25 ? 16 : 0),
  };
}

/**
 * Subtle product-authentic background backdrop SVG motif inside the #08090B canvas.
 */
function DomainMotif({ motif }) {
  return (
    <g opacity="0.22" pointerEvents="none" aria-hidden="true">
      {motif === "distributed" && (
        <>
          <circle cx="490" cy="230" r="140" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="4 6" />
          <circle cx="490" cy="230" r="245" fill="none" stroke="#8B5CF6" strokeWidth="1" strokeDasharray="2 8" />
          <circle cx="490" cy="230" r="350" fill="none" stroke="#262626" strokeWidth="1" />
        </>
      )}
      {motif === "map" && (
        <>
          <ellipse cx="490" cy="230" rx="340" ry="155" fill="none" stroke="#38BDF8" strokeWidth="1" strokeDasharray="5 7" />
          <ellipse cx="490" cy="230" rx="220" ry="100" fill="none" stroke="#22C55E" strokeWidth="1" strokeDasharray="3 5" />
          <line x1="120" y1="230" x2="860" y2="230" stroke="#262626" strokeWidth="1" strokeDasharray="2 6" />
          <line x1="490" y1="45" x2="490" y2="415" stroke="#262626" strokeWidth="1" strokeDasharray="2 6" />
        </>
      )}
      {motif === "waveform" && (
        <g transform="translate(80, 398)">
          {Array.from({ length: 44 }).map((_, idx) => {
            const h = 10 + ((idx * 17) % 28);
            const x = idx * 19;
            return (
              <rect
                key={idx}
                x={x}
                y={24 - h / 2}
                width="4"
                height={h}
                rx="2"
                fill={idx % 3 === 0 ? "#8B5CF6" : "#38BDF8"}
                opacity="0.45"
              />
            );
          })}
        </g>
      )}
      {motif === "pipeline" && (
        <>
          <rect x="44" y="42" width="892" height="376" rx="18" fill="none" stroke="#242834" strokeWidth="1" />
          {Array.from({ length: 12 }).map((_, idx) => (
            <rect
              key={idx}
              x={72 + idx * 72}
              y="404"
              width="28"
              height="6"
              rx="3"
              fill={idx % 2 === 0 ? "#38BDF8" : "#262626"}
              opacity="0.55"
            />
          ))}
        </>
      )}
      {(motif === "marketplace" || motif === "sync" || motif === "incident") && (
        <>
          <path
            d="M 80 390 Q 490 320 900 390"
            fill="none"
            stroke="#38BDF8"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <circle cx="490" cy="230" r="190" fill="none" stroke="#242834" strokeWidth="1" />
        </>
      )}
    </g>
  );
}

export default function ArchitectureCanvas({
  view,
  activeStep,
  selectedNodeId,
  onSelectNode,
  isFullscreen = false,
}) {
  const prefersReducedMotion = useReducedMotion();
  const nodesById = Object.fromEntries(view.nodes.map((node) => [node.id, node]));
  const activeNodeSet = new Set(activeStep?.activeNodes || []);
  const activeEdgeSet = new Set(activeStep?.activeEdges || []);

  return (
    <div className="relative w-full">
      {/* Desktop & Fullscreen Interactive Spatial Topology */}
      <div
        className={`hidden md:block relative w-full overflow-hidden rounded-[18px] border border-[#242834] bg-[#08090B] ${
          isFullscreen ? "min-h-[500px] lg:min-h-[540px]" : "min-h-[440px]"
        }`}
      >
        <div
          className="relative w-full"
          style={{ aspectRatio: `${CANVAS_W} / ${CANVAS_H}` }}
        >
          {/* SVG Directional Graph Layer */}
          <svg
            viewBox={`0 0 ${CANVAS_W} ${CANVAS_H}`}
            className="absolute inset-0 h-full w-full select-none"
            role="img"
            aria-label={`${view.title} architecture flow diagram`}
          >
            <defs>
              {Object.entries(EDGE_KIND_META).map(([kind, meta]) => (
                <marker
                  key={kind}
                  id={`arrow-${kind}`}
                  viewBox="0 0 10 10"
                  refX="8"
                  refY="5"
                  markerWidth="6"
                  markerHeight="6"
                  orient="auto-start-reverse"
                >
                  <path d="M 0 1 L 8 5 L 0 9 z" fill={meta.color} />
                </marker>
              ))}
              <marker
                id="arrow-muted"
                viewBox="0 0 10 10"
                refX="8"
                refY="5"
                markerWidth="5"
                markerHeight="5"
                orient="auto-start-reverse"
              >
                <path d="M 0 1 L 8 5 L 0 9 z" fill="#4B5563" />
              </marker>
            </defs>

            <DomainMotif motif={view.motif} />

            {view.edges.map((edge, edgeIdx) => {
              const fromNode = nodesById[edge.from];
              const toNode = nodesById[edge.to];
              if (!fromNode || !toNode) return null;

              const { d, labelX, labelY } = buildEdgePath(fromNode, toNode, edgeIdx);
              const isActive = activeEdgeSet.has(edge.id);
              const meta = EDGE_KIND_META[edge.kind] || EDGE_KIND_META.core;
              const strokeColor = isActive ? meta.color : "#323846";

              return (
                <g key={edge.id}>
                  {/* Base Curve */}
                  <path
                    d={d}
                    fill="none"
                    stroke={strokeColor}
                    strokeWidth={isActive ? 2.4 : 1.4}
                    strokeDasharray={edge.optional ? "5 5" : undefined}
                    strokeOpacity={isActive ? 0.92 : 0.55}
                    markerEnd={isActive ? `url(#arrow-${edge.kind || "core"})` : "url(#arrow-muted)"}
                    style={{ transition: "stroke 220ms ease, stroke-opacity 220ms ease" }}
                  />

                  {/* Animated directional pulse on active connections */}
                  {isActive && !prefersReducedMotion && (
                    <motion.path
                      d={d}
                      fill="none"
                      stroke={meta.color}
                      strokeWidth={2.8}
                      strokeLinecap="round"
                      strokeDasharray="10 18"
                      initial={{ strokeDashoffset: 56 }}
                      animate={{ strokeDashoffset: 0 }}
                      transition={{ duration: 1.5, repeat: Infinity, ease: "linear" }}
                      opacity="0.9"
                    />
                  )}

                  {/* Edge label pill */}
                  {edge.label && (() => {
                    const pillW = Math.min(136, Math.max(64, Math.round(edge.label.length * 5.8 + 18)));
                    return (
                      <g transform={`translate(${labelX}, ${labelY})`}>
                        <rect
                          x={-pillW / 2}
                          y="-10"
                          width={pillW}
                          height="20"
                          rx="6"
                          fill="#0B0D12"
                          stroke={isActive ? meta.color : "#232734"}
                          strokeOpacity={isActive ? 0.55 : 0.8}
                          strokeWidth="1"
                        />
                        <text
                          textAnchor="middle"
                          y="3.5"
                          fill={isActive ? "#F5F5F5" : "#9CA3AF"}
                          fontSize="10"
                          fontWeight={isActive ? "600" : "500"}
                          fontFamily="Inter, sans-serif"
                        >
                          {edge.label}
                        </text>
                      </g>
                    );
                  })()}
                </g>
              );
            })}
          </svg>

          {/* Interactive Node Cards Layer */}
          {view.nodes.map((node) => {
            const isSelected = selectedNodeId === node.id;
            const isActiveInStep = activeNodeSet.has(node.id);
            const statusStyle = STATUS_META[node.status] || STATUS_META.implemented;

            return (
              <button
                key={node.id}
                type="button"
                onClick={() => onSelectNode(node.id)}
                aria-pressed={isSelected}
                aria-label={`${node.label} — ${statusStyle.label}. Inspect component details.`}
                style={{
                  left: `${(node.x / CANVAS_W) * 100}%`,
                  top: `${(node.y / CANVAS_H) * 100}%`,
                }}
                className={`group absolute -translate-x-1/2 -translate-y-1/2 w-[134px] lg:w-[150px] rounded-[14px] border p-2.5 lg:p-3 text-left transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                  isSelected
                    ? "z-20 bg-[#151B28] border-[#38BDF8] shadow-[0_0_0_1px_rgba(56,189,248,0.45),0_12px_30px_rgba(0,0,0,0.65)] scale-[1.03]"
                    : isActiveInStep
                    ? "z-10 bg-[#11151E] border-[#38BDF8]/65 shadow-[0_10px_24px_rgba(0,0,0,0.55)]"
                    : "z-10 bg-[#11151E]/95 border-[#262B38] hover:border-[#4B5563]"
                }`}
              >
                <div className="flex items-center justify-between gap-1.5 mb-1.5">
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-1.5 py-0.5 text-[9px] font-medium tracking-tight"
                    style={{
                      backgroundColor: statusStyle.bg,
                      color: statusStyle.textColor,
                      border: `1px solid ${statusStyle.border}`,
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full shrink-0"
                      style={{ backgroundColor: statusStyle.dotColor }}
                    />
                    <span className="truncate max-w-[82px]">{statusStyle.label}</span>
                  </span>
                  {isActiveInStep && (
                    <CircleDot className="w-3 h-3 text-[#38BDF8] shrink-0" aria-hidden="true" />
                  )}
                </div>

                <div className="text-[12px] lg:text-[13px] font-semibold leading-snug text-[#F5F5F5] group-hover:text-white">
                  {node.label}
                </div>
                <div className="mt-0.5 text-[11px] text-[#A1A1AA] truncate">
                  {node.sublabel}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Mobile Compact Connected Flow Cards (< md) — Zero Horizontal Overflow */}
      <div className="md:hidden rounded-[16px] border border-[#242834] bg-[#08090B] p-3.5 space-y-2.5">
        {view.nodes.map((node, idx) => {
          const isSelected = selectedNodeId === node.id;
          const isActiveInStep = activeNodeSet.has(node.id);
          const statusStyle = STATUS_META[node.status] || STATUS_META.implemented;
          const nextEdge = view.edges.find((edge) => edge.from === node.id);

          return (
            <div key={node.id} className="space-y-2">
              <button
                type="button"
                onClick={() => onSelectNode(node.id)}
                aria-pressed={isSelected}
                className={`w-full rounded-[12px] border p-3 text-left transition-colors ${
                  isSelected
                    ? "bg-[#151B28] border-[#38BDF8]"
                    : isActiveInStep
                    ? "bg-[#11151E] border-[#38BDF8]/60"
                    : "bg-[#11151E] border-[#262B38]"
                }`}
              >
                <div className="flex items-center justify-between gap-2 mb-1">
                  <span className="text-[11px] font-medium text-[#A1A1AA]">{node.role}</span>
                  <span
                    className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] font-medium"
                    style={{
                      backgroundColor: statusStyle.bg,
                      color: statusStyle.textColor,
                      border: `1px solid ${statusStyle.border}`,
                    }}
                  >
                    <span
                      className="h-1.5 w-1.5 rounded-full"
                      style={{ backgroundColor: statusStyle.dotColor }}
                    />
                    {statusStyle.label}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <div>
                    <div className="text-sm font-semibold text-[#F5F5F5]">{node.label}</div>
                    <div className="text-xs text-[#A1A1AA]">{node.sublabel} · {node.protocol}</div>
                  </div>
                  <ArrowRight
                    className={`w-4 h-4 shrink-0 ${
                      isSelected ? "text-[#38BDF8]" : "text-[#52525B]"
                    }`}
                  />
                </div>
              </button>

              {idx < view.nodes.length - 1 && (
                <div className="flex items-center gap-2 pl-4 text-[11px] text-[#71717A]">
                  <ArrowDown className="w-3.5 h-3.5 text-[#38BDF8]/70 shrink-0" />
                  <span>{nextEdge?.label || "Connects to next component"}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
