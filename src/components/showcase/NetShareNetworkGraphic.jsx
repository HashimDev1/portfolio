/**
 * Subtle geometric distributed-network motif for the NetShare hero.
 * Pure vector SVG with restrained emerald hairlines representing regional
 * node connections — zero heavy animations or glowing gradients.
 */
export default function NetShareNetworkGraphic({ className = "" }) {
  const nodes = [
    { cx: 68, cy: 62, r: 4 },
    { cx: 196, cy: 36, r: 3.5 },
    { cx: 332, cy: 78, r: 4.5 },
    { cx: 138, cy: 152, r: 5 },
    { cx: 268, cy: 170, r: 6, core: true },
    { cx: 408, cy: 146, r: 4 },
    { cx: 74, cy: 256, r: 3.5 },
    { cx: 212, cy: 274, r: 4.5 },
    { cx: 362, cy: 258, r: 4 },
    { cx: 446, cy: 238, r: 3 },
  ];

  const links = [
    [0, 1],
    [0, 3],
    [1, 2],
    [1, 3],
    [2, 4],
    [2, 5],
    [3, 4],
    [3, 6],
    [3, 7],
    [4, 5],
    [4, 7],
    [4, 8],
    [5, 8],
    [5, 9],
    [6, 7],
    [7, 8],
    [8, 9],
  ];

  return (
    <svg
      viewBox="0 0 480 320"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Subtle concentric range arcs around core orchestrator */}
      <circle
        cx="268"
        cy="170"
        r="74"
        stroke="#34D399"
        strokeOpacity="0.14"
        strokeDasharray="3 5"
      />
      <circle
        cx="268"
        cy="170"
        r="138"
        stroke="#34D399"
        strokeOpacity="0.09"
        strokeDasharray="2 7"
      />

      {/* Edge connections */}
      {links.map(([a, b], idx) => (
        <line
          key={idx}
          x1={nodes[a].cx}
          y1={nodes[a].cy}
          x2={nodes[b].cx}
          y2={nodes[b].cy}
          stroke={a === 4 || b === 4 ? "#34D399" : "#A7F3D0"}
          strokeOpacity={a === 4 || b === 4 ? "0.28" : "0.14"}
          strokeWidth={a === 4 || b === 4 ? "1.2" : "1"}
        />
      ))}

      {/* Network nodes */}
      {nodes.map((node, idx) => (
        <g key={idx}>
          {node.core && (
            <circle
              cx={node.cx}
              cy={node.cy}
              r="14"
              stroke="#34D399"
              strokeOpacity="0.45"
              strokeWidth="1"
            />
          )}
          <circle
            cx={node.cx}
            cy={node.cy}
            r={node.r}
            fill={node.core ? "#34D399" : "#A7F3D0"}
            fillOpacity={node.core ? "0.95" : "0.55"}
          />
        </g>
      ))}
    </svg>
  );
}
