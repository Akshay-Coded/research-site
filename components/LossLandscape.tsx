import { lossLandscape } from "@/lib/figures";

// Fig. 1, the hero figure: a loss surface drawn from code, with dense line
// work that runs off the edge of the page. Contours fade in and the descent
// paths draw once; after that, now and then, a faint glint slides down a
// path into its minimum. That is all that moves.

// Which descent paths carry a glint, one after another.
const GLINTS = [2, 9, 15];
export default function LossLandscape({
  className = "",
  decorative = false,
}: {
  className?: string;
  decorative?: boolean;
}) {
  const { width, height, contours, minorContours, paths, arrows, flat, sharp } = lossLandscape();
  const [fx, fy] = flat;
  const [kx, ky] = sharp;
  const id = decorative ? "fig1-alt" : "fig1"; // two copies render; keep ids unique
  // The flat minimum is labelled to its right, clear of the at-a-glance panel.
  const lx = fx + 26;
  const ly = fy + 36;

  return (
    <svg
      viewBox={`0 0 ${width} ${height}`}
      className={className}
      {...(decorative ? { "aria-hidden": true } : { role: "img", "aria-labelledby": "fig1-title" })}
    >
      {!decorative && (
        <title id="fig1-title">
          Contour map of a loss surface over two parameters. Gradient descent from starting points round the edge
          settles into either a wide, flat minimum or a narrow, sharp one.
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

      <g mask={`url(#${id}-mask)`} className="fig-contours" fill="none" stroke="var(--color-ink)" strokeLinecap="round">
        <path d={minorContours} strokeWidth="0.6" opacity="0.26" />
        <path d={contours} strokeWidth="0.9" opacity="0.45" />
      </g>
      <g className="fig-draw" fill="none" stroke="var(--color-ink)" strokeWidth="0.85" strokeLinecap="round" opacity="0.75">
        {paths.map((d, i) => (
          <path key={i} d={d} pathLength={1} style={{ ["--i" as string]: i }} />
        ))}
      </g>
      <g className="fig-arrows" fill="none" stroke="var(--color-ink)" strokeWidth="0.9" strokeLinejoin="round">
        {arrows.map((d, i) => (
          <path key={i} d={d} />
        ))}
      </g>
      <g className="fig-glint" fill="none" stroke="var(--color-teal)" strokeWidth="2" strokeLinecap="round">
        {GLINTS.filter((g) => g < paths.length).map((g, i) => (
          <path key={g} d={paths[g]} pathLength={1} style={{ ["--g" as string]: i }} />
        ))}
      </g>
      <circle cx={fx} cy={fy} r="2.4" fill="var(--color-ink)" />
      <circle cx={kx} cy={ky} r="2" fill="var(--color-ink)" />

      <g stroke="var(--color-oxblood)" fill="none" strokeWidth="0.9">
        <circle cx={fx} cy={fy} r="8" />
        <path d={`M${fx + 6} ${fy + 6}L${lx} ${ly}H${lx + 100}`} />
        <circle cx={kx} cy={ky} r="6" />
        <path d={`M${kx + 5} ${ky - 4}L${kx + 30} ${ky - 34}H${kx + 150}`} />
      </g>
      <g fill="var(--color-oxblood)" stroke="var(--color-paper)" strokeWidth="4" paintOrder="stroke" fontFamily="var(--font-mono)" fontSize="11">
        <text x={lx + 6} y={ly - 7}>flat minimum</text>
        <text x={kx + 36} y={ky - 41}>sharp minimum</text>
      </g>
      <g fill="var(--color-graphite)" fontFamily="var(--font-mono)" fontSize="11">
        <text x={width / 2 + 8} y="64">θ₂</text>
        <text x={width - 150} y={height / 2 - 8}>θ₁</text>
      </g>
    </svg>
  );
}
