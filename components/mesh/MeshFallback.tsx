/**
 * Static drawing of the mesh: shown while the live scene loads, and kept for
 * reduced motion and devices without WebGL. Pure SVG, rendered on the server.
 */
const W = 1600;
const H = 900;

function strand(j: number, count: number) {
  const v = j / (count - 1);
  const pts: string[] = [];
  for (let i = 0; i <= 48; i++) {
    const u = i / 48;
    const x = 380 + u * 1300 - v * 260;
    const fold = Math.sin(u * 3.1 + v * 1.7) * 120 + Math.sin(u * 7.3 - v * 2.2) * 26;
    const y = 250 + v * 420 + fold * (0.55 + v * 0.6) - u * 120;
    pts.push(`${x.toFixed(1)},${y.toFixed(1)}`);
  }
  return `M${pts.join(" L")}`;
}

const STRANDS = Array.from({ length: 26 }, (_, j) => strand(j, 26));

export default function MeshFallback({ className = "", id = "mesh" }: { className?: string; id?: string }) {
  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      preserveAspectRatio="xMidYMid slice"
      className={`absolute inset-0 h-full w-full ${className}`}
      aria-hidden="true"
      focusable="false"
    >
      <defs>
        <radialGradient id={`${id}-fade`} cx="0.66" cy="0.5" r="0.55">
          <stop offset="0" stopColor="#fff" stopOpacity="1" />
          <stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-mask`}>
          <rect width={W} height={H} fill={`url(#${id}-fade)`} />
        </mask>
      </defs>
      <g mask={`url(#${id}-mask)`} fill="none" stroke="#008F83" strokeWidth="1" vectorEffect="non-scaling-stroke">
        {STRANDS.map((d, i) => (
          <path key={i} d={d} strokeOpacity={0.18 + (i % 5 === 0 ? 0.22 : 0)} />
        ))}
      </g>
    </svg>
  );
}
