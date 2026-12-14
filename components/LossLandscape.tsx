import { lossLandscape } from "@/lib/figures";

// [path index, seconds per loop, start delay]: a few paths into each minimum.
const MARBLES: [number, number, number][] = [
  [0, 7.5, 2.6],
  [3, 8.5, 4.1],
  [8, 7, 5.3],
  [13, 9, 3.2],
  [17, 8, 6.4],
  [18, 9.5, 7.6],
];

// Fig. 1. Plays the role of the botanical engraving in an editorial
// masthead: dense line work that runs off the edge of the page.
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
      {/* Optimiser "marbles": each rolls down a descent path, rests in its
          minimum, fades, and starts again. */}
      {MARBLES.map(([pathIndex, dur, delay]) => (
        <circle key={pathIndex} className="marble" r="3.2" fill="var(--color-oxblood)" opacity="0">
          <animateMotion
            dur={`${dur}s`}
            begin={`${delay}s`}
            repeatCount="indefinite"
            path={paths[pathIndex]}
            keyPoints="0;1;1"
            keyTimes="0;0.7;1"
            calcMode="spline"
            keySplines="0.35 0 0.25 1;0 0 1 1"
          />
          <animate
            attributeName="opacity"
            dur={`${dur}s`}
            begin={`${delay}s`}
            repeatCount="indefinite"
            values="0;0.95;0.95;0"
            keyTimes="0;0.06;0.88;1"
          />
        </circle>
      ))}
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
