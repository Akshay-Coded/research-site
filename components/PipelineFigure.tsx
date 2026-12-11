// Fig. 3: how GrayDiff runs backwards. Forward (ink): the solver trains the
// surrogate. Backward (oxblood): gradients flow from a target pattern to
// F and k, and every answer is checked again by the solver.
const W = 450;
const H = 214;
const BOX_W = 100;
const BOX_H = 34;
const COLS = [4, 175, 346];
const ROWS = [34, 150];

type Box = { x: number; y: number; title: string; sub: string; accent?: boolean };
const boxes: Box[] = [
  { x: COLS[0], y: ROWS[0], title: "Solver", sub: "ground truth" },
  { x: COLS[1], y: ROWS[0], title: "Surrogate", sub: "77K params" },
  { x: COLS[2], y: ROWS[0], title: "Pattern", sub: "rollout" },
  { x: COLS[0], y: ROWS[1], title: "F, k", sub: "recovered", accent: true },
  { x: COLS[1], y: ROWS[1], title: "Frozen net", sub: "differentiable" },
  { x: COLS[2], y: ROWS[1], title: "Target", sub: "pattern wanted" },
];

const mid = (b: Box) => b.y + BOX_H / 2;
const forward = [
  { d: `M${COLS[0] + BOX_W} ${mid(boxes[0])}H${COLS[1] - 4}`, label: "train", lx: (COLS[0] + BOX_W + COLS[1]) / 2 },
  { d: `M${COLS[1] + BOX_W} ${mid(boxes[1])}H${COLS[2] - 4}`, label: "step", lx: (COLS[1] + BOX_W + COLS[2]) / 2 },
];
const backward = [
  { d: `M${COLS[2]} ${mid(boxes[5])}H${COLS[1] + BOX_W + 4}`, label: "loss", lx: (COLS[1] + BOX_W + COLS[2]) / 2 },
  { d: `M${COLS[1]} ${mid(boxes[4])}H${COLS[0] + BOX_W + 4}`, label: "backprop", lx: (COLS[0] + BOX_W + COLS[1]) / 2 },
];
// Recovered F, k go back up to the solver to be re-verified.
const verify = `M${COLS[0] + 30} ${ROWS[1]}V${ROWS[0] + BOX_H + 4}`;

function Arrow({ d, color, id }: { d: string; color: string; id: string }) {
  return (
    <>
      <path d={d} stroke={color} strokeWidth="0.9" fill="none" markerEnd={`url(#${id})`} />
      <path d={d} stroke={color} strokeWidth="2" fill="none" className="edge-flow" opacity="0.55" />
    </>
  );
}

export default function PipelineFigure({ number }: { number: number }) {
  return (
    <figure className="mt-10">
      <div className="border-t border-ink pt-4">
        <svg viewBox={`0 0 ${W} ${H}`} className="block h-auto w-full" role="img" aria-labelledby="fig-pipeline-title">
          <title id="fig-pipeline-title">
            Diagram. Forward: a numerical solver trains a 77K-parameter surrogate, which steps a pattern forward.
            Backward: a loss against a target pattern flows back through the frozen surrogate to recover the feed and
            kill rates F and k, which are then re-verified by the solver.
          </title>
          <defs>
            {[
              ["arr-ink", "var(--color-ink)"],
              ["arr-ox", "var(--color-oxblood)"],
            ].map(([id, c]) => (
              <marker key={id} id={id} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="7" markerHeight="7" orient="auto">
                <path d="M0 0L8 4L0 8Z" fill={c} />
              </marker>
            ))}
          </defs>

          <g fontFamily="var(--font-mono)" fontSize="10" fill="var(--color-graphite)">
            <text x={W} y="14" textAnchor="end">FORWARD</text>
            <text x={W} y={ROWS[1] - 20} textAnchor="end">INVERSE</text>
          </g>

          {forward.map((a) => (
            <Arrow key={a.label} d={a.d} color="var(--color-ink)" id="arr-ink" />
          ))}
          {backward.map((a) => (
            <Arrow key={a.label} d={a.d} color="var(--color-oxblood)" id="arr-ox" />
          ))}
          <Arrow d={verify} color="var(--color-oxblood)" id="arr-ox" />

          <g fontFamily="var(--font-mono)" fontSize="10" textAnchor="middle">
            {forward.map((a) => (
              <text key={a.label} x={a.lx} y={ROWS[0] + BOX_H / 2 - 7} fill="var(--color-graphite)">
                {a.label}
              </text>
            ))}
            {backward.map((a) => (
              <text key={a.label} x={a.lx} y={ROWS[1] + BOX_H / 2 - 7} fill="var(--color-oxblood)">
                {a.label}
              </text>
            ))}
          </g>
          <text x={COLS[0] + 38} y={(ROWS[0] + BOX_H + ROWS[1]) / 2 + 4} fontFamily="var(--font-mono)" fontSize="10" fill="var(--color-oxblood)">
            re-verify ✓
          </text>

          {boxes.map((b) => (
            <g key={b.title}>
              <rect
                x={b.x}
                y={b.y}
                width={BOX_W}
                height={BOX_H}
                fill="var(--color-paper)"
                stroke={b.accent ? "var(--color-oxblood)" : "var(--color-ink)"}
                strokeWidth={b.accent ? 1.2 : 0.9}
              />
              <text x={b.x + 9} y={b.y + 15} fontFamily="var(--font-serif)" fontSize="13.5" fill="var(--color-ink)">
                {b.title}
              </text>
              <text x={b.x + 9} y={b.y + 27} fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-graphite)">
                {b.sub}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <figcaption className="mono-meta mt-3 max-w-[26rem]">
        <span className="text-oxblood">Fig. {number}</span> Running the surrogate backwards. The solver trains it; gradients
        from a target pattern recover F and k; the solver checks every answer.
      </figcaption>
    </figure>
  );
}
