/**
 * Cyfendry's family of computational graphics. Each motif is drawn from code with a
 * fixed seed, so it renders identically on the server and the client and needs no
 * image files. They share one visual grammar: fine luminous lines and points on carbon,
 * with a single highlighted path that moves (paused for reduced motion).
 *
 *  direction     many paths resolving into one heading: strategy and adoption
 *  agents        work routed through a field of nodes: agents and automation
 *  governance    concentric boundaries with checkpoints: oversight and controls
 *  data          layered strata of points: data that can be relied on
 *  connectivity  a network drawn between people and ideas: the company itself
 */

export type MotifKind = "direction" | "agents" | "governance" | "data" | "connectivity";

const LUM = "#53D5C3";
const TEAL = "#008D83";
const W = 480;
const H = 360;

function rng(seed: number) {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const f = (n: number) => Math.round(n * 10) / 10;

function Direction() {
  const r = rng(11);
  const tx = W * 0.86;
  const ty = H * 0.46;
  const lines = Array.from({ length: 34 }, (_, i) => {
    const y0 = (i / 33) * H * 1.3 - H * 0.15;
    const x0 = -20 + r() * 60;
    const c1x = W * (0.3 + r() * 0.15);
    const c1y = y0 + (r() - 0.5) * 80;
    const c2x = W * (0.6 + r() * 0.1);
    const c2y = ty + (y0 - ty) * 0.25;
    return { d: `M${f(x0)} ${f(y0)} C${f(c1x)} ${f(c1y)} ${f(c2x)} ${f(c2y)} ${f(tx)} ${f(ty)}`, o: 0.12 + r() * 0.3 };
  });
  const hero = lines[21];
  return (
    <>
      {lines.map((l, i) => <path key={i} d={l.d} fill="none" stroke={TEAL} strokeWidth="1" strokeOpacity={l.o} />)}
      <path d={hero.d} fill="none" stroke={LUM} strokeWidth="1.6" className="motif-flow" />
      <path d={`M${f(tx)} ${f(ty)} L${f(W + 20)} ${f(ty)}`} stroke={LUM} strokeWidth="1.6" />
      <circle cx={tx} cy={ty} r="5" fill={LUM} />
      <circle cx={tx} cy={ty} r="14" fill="none" stroke={LUM} strokeOpacity="0.35" className="motif-pulse" />
    </>
  );
}

function Agents() {
  const r = rng(29);
  const cols = 12;
  const rows = 9;
  const gx = W / (cols + 1);
  const gy = H / (rows + 1);
  const pt = (c: number, rr: number) => [f(gx * (c + 1)), f(gy * (rr + 1))] as const;
  const dots = [];
  for (let c = 0; c < cols; c++) for (let rr = 0; rr < rows; rr++) dots.push({ c, rr, o: 0.15 + r() * 0.25 });
  // Three routes that step across the grid, like work handed between agents.
  const routes = [
    [[0, 6], [3, 6], [3, 2], [7, 2], [7, 5], [11, 5]],
    [[0, 1], [2, 1], [2, 4], [6, 4], [6, 7], [11, 7]],
    [[0, 3], [5, 3], [5, 0], [9, 0], [9, 3], [11, 3]],
  ].map((rt) => rt.map(([c, rr]) => pt(c, rr)));
  return (
    <>
      {dots.map((d, i) => {
        const [x, y] = pt(d.c, d.rr);
        return <circle key={i} cx={x} cy={y} r="1.6" fill={TEAL} fillOpacity={d.o * 2} />;
      })}
      {routes.map((rt, i) => (
        <g key={i}>
          <polyline points={rt.map((p) => p.join(",")).join(" ")} fill="none" stroke={i === 0 ? LUM : TEAL} strokeWidth={i === 0 ? 1.6 : 1.1} strokeOpacity={i === 0 ? 1 : 0.7} className={i === 0 ? "motif-flow" : undefined} />
          {rt.slice(1, -1).map(([x, y], j) => (
            <rect key={j} x={x - 4} y={y - 4} width="8" height="8" fill="#111313" stroke={i === 0 ? LUM : TEAL} strokeWidth="1.2" />
          ))}
        </g>
      ))}
    </>
  );
}

function Governance() {
  const r = rng(53);
  const cx = W * 0.58;
  const cy = H * 0.5;
  const rings = [44, 82, 120, 158, 196];
  const inside = Array.from({ length: 70 }, () => {
    const a = r() * Math.PI * 2;
    const d = Math.sqrt(r()) * 110;
    return { x: f(cx + Math.cos(a) * d), y: f(cy + Math.sin(a) * d * 0.8), o: 0.3 + r() * 0.5 };
  });
  const outside = Array.from({ length: 40 }, () => {
    const a = r() * Math.PI * 2;
    const d = 210 + r() * 120;
    return { x: f(cx + Math.cos(a) * d), y: f(cy + Math.sin(a) * d * 0.8), o: 0.08 + r() * 0.12 };
  });
  return (
    <>
      {rings.map((rad, i) => (
        <ellipse key={rad} cx={cx} cy={cy} rx={rad} ry={rad * 0.8} fill="none" stroke={i === 2 ? LUM : TEAL} strokeOpacity={i === 2 ? 0.9 : 0.35} strokeWidth={i === 2 ? 1.5 : 1} strokeDasharray={i % 2 ? "2 6" : undefined} className={i === 2 ? "motif-spin" : undefined} style={{ transformOrigin: `${cx}px ${cy}px` }} />
      ))}
      {[0, 72, 144, 216, 288].map((deg) => {
        const a = (deg * Math.PI) / 180;
        return <rect key={deg} x={f(cx + Math.cos(a) * 120 - 4)} y={f(cy + Math.sin(a) * 96 - 4)} width="8" height="8" fill={LUM} />;
      })}
      {inside.map((p, i) => <circle key={i} cx={p.x} cy={p.y} r="1.8" fill={LUM} fillOpacity={p.o} />)}
      {outside.map((p, i) => <circle key={`o${i}`} cx={p.x} cy={p.y} r="1.5" fill={TEAL} fillOpacity={p.o} />)}
    </>
  );
}

function Data() {
  const r = rng(71);
  const layers = 7;
  const cols = 46;
  const out = [];
  for (let l = 0; l < layers; l++) {
    const base = H * 0.22 + l * 34;
    const amp = 10 + l * 2;
    const phase = r() * Math.PI * 2;
    for (let c = 0; c < cols; c++) {
      const x = (c / (cols - 1)) * (W + 40) - 20;
      const y = base + Math.sin(c / 5 + phase) * amp;
      out.push({ x: f(x), y: f(y), l, keep: r() > 0.12 });
    }
  }
  return (
    <>
      {out.filter((p) => p.keep).map((p, i) => (
        <circle key={i} cx={p.x} cy={p.y} r={p.l === 2 ? 2.4 : 1.7} fill={p.l === 2 ? LUM : TEAL} fillOpacity={p.l === 2 ? 0.95 : 0.25 + (p.l / layers) * 0.35} />
      ))}
      <line x1="0" x2={W} y1={H * 0.22 + 2 * 34} y2={H * 0.22 + 2 * 34} stroke={LUM} strokeOpacity="0.25" className="motif-flow" />
    </>
  );
}

function Connectivity() {
  const r = rng(97);
  const nodes = Array.from({ length: 26 }, () => ({ x: f(20 + r() * (W - 40)), y: f(20 + r() * (H - 40)) }));
  const edges: [number, number][] = [];
  nodes.forEach((a, i) => {
    const near = nodes
      .map((b, j) => ({ j, d: (a.x - b.x) ** 2 + (a.y - b.y) ** 2 }))
      .filter((n) => n.j !== i)
      .sort((p, q) => p.d - q.d)
      .slice(0, 3);
    near.forEach((n) => { if (!edges.some(([p, q]) => (p === n.j && q === i))) edges.push([i, n.j]); });
  });
  const path = [3, 8, 14, 19, 24].map((i) => nodes[i]);
  return (
    <>
      {edges.map(([i, j], k) => <line key={k} x1={nodes[i].x} y1={nodes[i].y} x2={nodes[j].x} y2={nodes[j].y} stroke={TEAL} strokeOpacity="0.35" />)}
      <polyline points={path.map((n) => `${n.x},${n.y}`).join(" ")} fill="none" stroke={LUM} strokeWidth="1.6" className="motif-flow" />
      {nodes.map((n, i) => <circle key={i} cx={n.x} cy={n.y} r={path.includes(n) ? 4 : 2.2} fill={path.includes(n) ? LUM : TEAL} />)}
    </>
  );
}

const draw: Record<MotifKind, () => JSX.Element> = { direction: Direction, agents: Agents, governance: Governance, data: Data, connectivity: Connectivity };

export default function Motif({ kind, className = "" }: { kind: MotifKind; className?: string }) {
  const Draw = draw[kind];
  return (
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
      <Draw />
    </svg>
  );
}
