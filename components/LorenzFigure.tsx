import { lorenz } from "@/lib/figures";

// Fig. 1, the hero figure: the Lorenz attractor drawn from code, as fine
// engraved line work that runs off the edge of the page. The orbit draws
// once on load; after that, now and then, a faint teal glint follows the
// flow round one wing. That is all that moves.

export default function LorenzFigure({
  className = "",
  decorative = false,
}: {
  className?: string;
  decorative?: boolean;
}) {
  const { width, height, orbit, glints, fixed } = lorenz();
  const [[mx, my], [px, py]] = fixed;
  const id = decorative ? "fig1-alt" : "fig1"; // two copies render; keep ids unique

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-labelledby": `${id}-title` })}
    >
      {!decorative && (
        <title id={`${id}-title`}>
          The Lorenz attractor: a single trajectory of Lorenz&apos;s convection equations, looping round two
          fixed points in a pair of wings without ever repeating.
        </title>
      )}

      <defs>
        <linearGradient id={`${id}-fade`} x1="0" x2="1" y1="0" y2="0">
          <stop offset="0" stopColor="#fff" stopOpacity="0" />
          <stop offset="0.16" stopColor="#fff" stopOpacity="1" />
        </linearGradient>
        <mask id={`${id}-mask`}>
          <rect width={width} height={height} fill={`url(#${id}-fade)`} />
        </mask>
      </defs>

      <g mask={`url(#${id}-mask)`}>
        <g className="fig-draw" fill="none" stroke="var(--color-ink)" strokeWidth="0.6" strokeLinejoin="round" opacity="0.62">
          {orbit.map((d, i) => (
            <path key={i} d={d} pathLength={1} style={{ ["--i" as string]: i }} />
          ))}
        </g>
        <g className="fig-glint" fill="none" stroke="var(--color-teal)" strokeWidth="1.8" strokeLinecap="round">
          {glints.map((d, i) => (
            <path key={i} d={d} pathLength={1} style={{ ["--g" as string]: i }} />
          ))}
        </g>
      </g>

      <g className="fig-arrows">
        <g fill="var(--color-ink)">
          <circle cx={mx} cy={my} r="2" />
          <circle cx={px} cy={py} r="2" />
        </g>
        <g stroke="var(--color-oxblood)" fill="none" strokeWidth="0.9">
          <circle cx={mx} cy={my} r="7" />
          <circle cx={px} cy={py} r="7" />
        </g>
        <g fill="var(--color-oxblood)" stroke="var(--color-paper)" strokeWidth="4" paintOrder="stroke" fontFamily="var(--font-mono)" fontSize="11">
          <text x={mx - 12} y={my - 14} textAnchor="end">C⁻</text>
          <text x={px + 12} y={py - 14}>C⁺</text>
        </g>
        <g fill="var(--color-graphite)" fontFamily="var(--font-mono)" fontSize="11">
          <text x={width * 0.2} y={height * 0.9}>dx/dt = σ(y − x)</text>
          <text x={width * 0.2} y={height * 0.9 + 18}>dy/dt = x(ρ − z) − y</text>
          <text x={width * 0.2} y={height * 0.9 + 36}>dz/dt = xy − βz</text>
          <text x={width * 0.72} y={height * 0.9}>x →</text>
          <text x={width * 0.2} y={height * 0.18}>z ↑</text>
        </g>
      </g>
    </svg>
  );
}
