import type { InterestKey } from "@/lib/site";

// Each area gets a small diagram of its central object instead of an icon.
export function Glyph({ kind }: { kind: InterestKey }) {
  const common = {
    viewBox: "0 0 96 60",
    className: "h-[60px] w-[96px]",
    fill: "none",
    stroke: "var(--color-ink)",
    strokeWidth: 1,
    "aria-hidden": true,
  } as const;

  if (kind === "sciml") {
    // An operator mapping one function to another.
    return (
      <svg {...common}>
        <path d="M4 36c4-10 7 10 11 0s6-14 10-2 5 6 7 2" />
        <path d="M60 40c8-2 12-22 20-22s9 8 12 12" />
        <path className="glyph-arrow" d="M38 30h16m-4-3.5 4 3.5-4 3.5" />
        <text x="42" y="22" fill="var(--color-ink)" stroke="none" fontFamily="var(--font-serif)" fontStyle="italic" fontSize="12">
          G
        </text>
        <path d="M4 52h28M60 52h32" strokeOpacity="0.35" />
      </svg>
    );
  }
  if (kind === "compbio") {
    // A small regulatory network: arrows activate, bars inhibit.
    const n: [number, number][] = [
      [14, 14], [46, 8], [78, 18], [30, 46], [66, 48],
    ];
    return (
      <svg {...common} className={`${common.className} glyph-net`}>
        <path d="M19 14.5 40 9.5m-3.6-2.3L41 9.3l-3.3 3.3" />
        <path d="M51 10l21 6.5" />
        <path d="M71 13.4 73.5 19" />
        <path d="M16 19l11 22m-3.7-1.6 3.9 2.5.2-4.6" />
        <path d="M35 46h25m-3.5-3.5L61 46l-4.5 3.5" />
        <path d="M76 23 68 43m-3-1.6 5.7 2.4" />
        {n.map(([x, y], i) => (
          <circle key={i} cx={x} cy={y} r="4" fill="var(--color-paper)" />
        ))}
      </svg>
    );
  }
  // Reliability diagram: confidence against accuracy.
  return (
    <svg {...common}>
      <path d="M8 54h80M8 54V4" strokeOpacity="0.6" />
      <path d="M8 54 88 4" strokeDasharray="2 3" strokeOpacity="0.6" />
      <path className="glyph-stairs" pathLength={1} d="M8 54v-3h16v-8h16v-9h16v-12h16v-6h16" />
    </svg>
  );
}

