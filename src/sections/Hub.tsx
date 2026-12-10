import { frameworks, hub } from "@/lib/content";

/**
 * Security management at the centre, linked to everything it delivers.
 * Drawn as a tilted platform with the deliverables standing around it; a
 * pulse travels each link once in turn. On small screens the same content
 * becomes a list under the hub.
 */
const W = 1000;
const H = 520;
const CX = W / 2;
const CY = 300;
const RX = 400;
const RY = 165;

function nodeAt(i: number, n: number) {
  // Start top-left and go round; slight offset so no node sits exactly behind the hub.
  const a = (i / n) * Math.PI * 2 - Math.PI / 2 - Math.PI / n;
  return { x: CX + RX * Math.cos(a), y: CY + RY * Math.sin(a) };
}

export function Hub() {
  const n = hub.nodes.length;
  return (
    <section id="management" aria-labelledby="hub-title" className="overflow-hidden bg-ink px-[var(--gutter)] py-[var(--section-y)] text-white">
      <div className="mx-auto max-w-[1240px]">
        <h2 id="hub-title" className="h-section">
          {hub.title}
        </h2>
        <p className="lede mt-4 !text-on-ink">{hub.lede}</p>

        {/* Diagram: medium screens and up */}
        <div className="relative mt-10 hidden md:block">
          <svg viewBox={`0 0 ${W} ${H}`} className="w-full" role="img" aria-labelledby="hub-diagram-title">
            <title id="hub-diagram-title">Security management linked to {hub.nodes.map((x) => x.name).join(", ")}</title>
            <defs>
              <radialGradient id="hub-floor" cx="50%" cy="50%" r="50%">
                <stop offset="0%" stopColor="#1f3442" />
                <stop offset="100%" stopColor="#0e1a22" />
              </radialGradient>
              <linearGradient id="hub-side" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#24394a" />
                <stop offset="100%" stopColor="#0e1a22" />
              </linearGradient>
            </defs>

            {/* The platform: an elliptical floor with depth, and guide rings. */}
            <ellipse cx={CX} cy={CY + 26} rx={RX + 70} ry={RY + 40} fill="url(#hub-side)" opacity="0.7" />
            <ellipse cx={CX} cy={CY} rx={RX + 70} ry={RY + 40} fill="url(#hub-floor)" stroke="#2a404e" />
            <ellipse cx={CX} cy={CY} rx={RX} ry={RY} fill="none" stroke="#2f4756" strokeDasharray="3 7" />
            <ellipse cx={CX} cy={CY} rx={RX * 0.55} ry={RY * 0.55} fill="none" stroke="#2a404e" />

            {/* Links, each with a pulse that travels outwards in turn. */}
            {hub.nodes.map((node, i) => {
              const p = nodeAt(i, n);
              const d = `M${CX} ${CY} L${p.x} ${p.y}`;
              return (
                <g key={node.name}>
                  <path d={d} stroke="#3b5566" strokeWidth="1.5" fill="none" />
                  <path d={d} stroke="var(--color-signal)" strokeWidth="2.5" strokeLinecap="round" fill="none" pathLength="100" strokeDasharray="8 92" className="hub-pulse" style={{ animationDelay: `${i * 0.5}s` }} />
                </g>
              );
            })}

            {/* The hub: a raised disc. */}
            <ellipse cx={CX} cy={CY + 16} rx="118" ry="50" fill="#a3500f" />
            <ellipse cx={CX} cy={CY} rx="118" ry="50" fill="var(--color-signal)" />
            <ellipse cx={CX} cy={CY} rx="96" ry="38" fill="none" stroke="#0e1a22" strokeOpacity="0.25" />
            <text x={CX} y={CY - 4} textAnchor="middle" className="fill-ink" style={{ font: "800 19px var(--font-sans)", letterSpacing: "-0.02em" }}>
              Security
            </text>
            <text x={CX} y={CY + 18} textAnchor="middle" className="fill-ink" style={{ font: "800 19px var(--font-sans)", letterSpacing: "-0.02em" }}>
              management
            </text>

            {/* Deliverables, standing on the platform. */}
            {hub.nodes.map((node, i) => {
              const p = nodeAt(i, n);
              const w = 214;
              const h = 58;
              return (
                <g key={node.name} transform={`translate(${p.x - w / 2} ${p.y - h - 6})`}>
                  <rect x="0" y={h - 2} width={w} height="10" rx="5" fill="#081118" opacity="0.6" />
                  <rect width={w} height={h} rx="10" fill="#ffffff" />
                  <rect width={w} height="22" rx="10" fill="#16242d" />
                  <rect y="12" width={w} height="10" fill="#16242d" />
                  <text x="12" y="15.5" className="fill-white" style={{ font: "700 11.5px var(--font-sans)" }}>
                    {node.name}
                  </text>
                  <text x="12" y="42" className="fill-ink" style={{ font: "500 11.5px var(--font-sans)" }}>
                    {node.detail}
                  </text>
                  <circle cx={w / 2} cy={h + 6} r="4" fill="var(--color-signal)" />
                </g>
              );
            })}
          </svg>
        </div>

        {/* Small screens: the hub, then its deliverables. */}
        <div className="mt-10 md:hidden">
          <p className="mx-auto w-fit rounded-full bg-signal px-6 py-3 text-center text-[17px] font-extrabold text-ink">Security management</p>
          <ul className="mt-4 grid grid-cols-2 gap-2">
            {hub.nodes.map((node) => (
              <li key={node.name} className="overflow-hidden rounded-lg bg-white text-ink">
                <p className="bg-[#16242d] px-3 py-1.5 text-[12px] font-bold text-white">{node.name}</p>
                <p className="px-3 py-2 text-[12px] leading-snug">{node.detail}</p>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 border-t border-ink-line pt-10">
          <h3 className="text-[15px] font-bold">Aligned with recognised practice</h3>
          <ul className="mt-6 grid grid-cols-2 gap-3 md:grid-cols-3 xl:grid-cols-5">
            {frameworks.map((f) => (
              <li key={f.name} className="flex flex-col items-start gap-2.5 rounded-xl border border-ink-line px-4 py-3.5 sm:flex-row sm:items-center sm:gap-3">
                <Seal />
                <span className="min-w-0">
                  <span className="block text-[14px] font-bold leading-tight">{f.name}</span>
                  <span className="mt-0.5 block text-[12px] leading-snug text-on-ink-muted">{f.note}</span>
                </span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-[12px] text-on-ink-muted">Ordanav is aligned with these frameworks and is not certified, accredited or endorsed by the bodies that own them.</p>
        </div>
      </div>
    </section>
  );
}

/** One mark for every framework: a shield with a check, in Ordanav's own style. */
function Seal() {
  return (
    <svg viewBox="0 0 32 36" className="h-9 w-8 shrink-0" aria-hidden="true">
      <path d="M16 2l12 4.5v9.8c0 8-5.2 14.2-12 17.7C9.2 30.5 4 24.3 4 16.3V6.5z" fill="#16242d" stroke="var(--color-signal)" strokeWidth="1.5" />
      <path d="M10.5 17.5l3.8 3.8 7.5-7.8" fill="none" stroke="var(--color-signal)" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}
