import { grayScott } from "@/lib/figures";

// Fig. 2: a Gray–Scott pattern from the reference solver, traced as
// contours of the v concentration. Engraved line work, like the plates.
export default function GrayScottFigure({ label }: { label: string }) {
  const { width, height, outer, inner, F, k, steps } = grayScott();
  return (
    <svg viewBox={`0 0 ${width} ${height + 22}`} className="gs-fig block h-auto w-full" role="img" aria-label={label}>
      <g className="gs-grow" fill="none" stroke="var(--color-ink)" strokeLinejoin="round">
        <path d={outer} strokeWidth="0.7" opacity="0.45" />
        <path d={inner} strokeWidth="1.1" opacity="0.9" />
      </g>
      <g fill="var(--color-graphite)" fontFamily="var(--font-mono)" fontSize="11">
        <text x="0" y={height + 17}>
          F = {F} · k = {k}
        </text>
        <text x={width} y={height + 17} textAnchor="end">
          t = {steps.toLocaleString("en-GB")} steps
        </text>
      </g>
    </svg>
  );
}
