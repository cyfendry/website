/**
 * Abstract editorial graphic: four strands (innovation, governance, resilience,
 * transformation) converging and travelling on together. Static SVG, no motion.
 */
const STRANDS = [
  { from: 60, ctrl: 120, color: "#2FB3A6" },
  { from: 190, ctrl: 210, color: "#6CCBC0" },
  { from: 330, ctrl: 300, color: "#008F83" },
  { from: 460, ctrl: 390, color: "#BDBDBD" },
];

export default function Intersection({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 640 520" className={className} role="img" aria-label="Four lines converging into one direction">
      <rect width="640" height="520" fill="#101010" />
      <g fill="none" strokeLinecap="round">
        {STRANDS.map((s, i) => (
          <g key={i}>
            {Array.from({ length: 9 }, (_, k) => {
              const o = (k - 4) * 3.2;
              return (
                <path
                  key={k}
                  d={`M0 ${s.from + o} C 180 ${s.ctrl + o}, 260 ${262 + o * 0.35}, 360 ${262 + o * 0.35} S 560 ${250 + o * 0.6 - i * 4}, 640 ${236 + o * 0.6 - i * 6}`}
                  stroke={s.color}
                  strokeOpacity={k === 4 ? 0.95 : 0.22}
                  strokeWidth={k === 4 ? 1.4 : 0.8}
                />
              );
            })}
          </g>
        ))}
      </g>
      <circle cx="360" cy="262" r="3.5" fill="#F5F3EF" />
      <circle cx="360" cy="262" r="14" fill="none" stroke="#F5F3EF" strokeOpacity="0.35" />
    </svg>
  );
}
