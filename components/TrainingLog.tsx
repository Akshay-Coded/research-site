
// A simulated training run in the hero: the finished loss curve and the last
// lines of its epoch log. Pure decoration, seeded so it renders the same
// everywhere.

const EPOCHS = 600;
const STEP = 6; // epochs per tick
const W = 360;
const H = 72;

function rng(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeRun(seed: number) {
  const rand = rng(seed);
  const train: number[] = [];
  const val: number[] = [];
  let smooth = 0;
  for (let e = 0; e <= EPOCHS; e += STEP) {
    const base = 0.85 * Math.exp(-e / 85) + 0.028;
    smooth = 0.7 * smooth + 0.3 * (rand() - 0.5);
    train.push(Math.max(0.02, base * (1 + 0.22 * smooth)));
    const overfit = e > 420 ? ((e - 420) / 180) * 0.006 : 0;
    val.push(base * 1.08 + 0.004 + overfit + 0.012 * (rand() - 0.5) * Math.exp(-e / 300));
  }
  return { train, val };
}

const X = (i: number) => (i * STEP * W) / EPOCHS;
const Y = (v: number) => H - 4 - (Math.log(v / 0.02) / Math.log(0.95 / 0.02)) * (H - 8);
const line = (vs: number[]) => vs.map((v, i) => `${i ? "L" : "M"}${X(i).toFixed(1)} ${Y(v).toFixed(1)}`).join("");

export default function TrainingLog({ className = "" }: { className?: string }) {
  const run = 1;
  const frame = EPOCHS / STEP;
  const data = makeRun(run);

  const shownTrain = data.train.slice(0, frame + 1);
  const shownVal = data.val.slice(0, frame + 1);
  const best = Math.min(...shownVal);
  const logLines = Array.from({ length: 3 }, (_, k) => frame - 2 + k).filter((i) => i >= 0);
  const head = shownTrain.length - 1;

  return (
    <div className={`relative border border-ink bg-paper ${className}`} aria-hidden="true">
      <span className="mono-caps absolute -top-px left-5 flex -translate-y-full items-center gap-2 bg-ink px-3 pt-[3px] text-paper">
        <span className="inline-block h-[6px] w-[6px] rounded-full bg-paper/60" />
        Run complete
      </span>

      <div className="px-5 pb-4 pt-5">
        <div className="mono-meta flex justify-between">
          <span>run {String(run).padStart(2, "0")} · demo, simulated</span>
          <span className="tabular-nums">best val {best.toFixed(4)}</span>
        </div>

        <svg viewBox={`0 0 ${W} ${H}`} className="mt-3 block h-auto w-full overflow-visible">
          {[0.5, 0.1, 0.05].map((v) => (
            <line key={v} x1="0" x2={W} y1={Y(v)} y2={Y(v)} stroke="var(--color-rule)" strokeDasharray="1 4" />
          ))}
          <path d={line(shownVal)} fill="none" stroke="var(--color-graphite)" strokeWidth="1" strokeDasharray="3 2" />
          <path d={line(shownTrain)} fill="none" stroke="var(--color-ink)" strokeWidth="1.3" />
          <circle cx={X(head)} cy={Y(shownTrain[head])} r="2.8" fill="var(--color-oxblood)" />
          <text x={W} y={H + 12} textAnchor="end" fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-graphite)">
            epoch {EPOCHS}
          </text>
          <text x="0" y={H + 12} fontFamily="var(--font-mono)" fontSize="9" fill="var(--color-graphite)">
            train — val ‐ ‐
          </text>
        </svg>

        <ol className="mt-5 border-t border-rule pt-2 font-mono text-[0.72rem] leading-[1.8] text-graphite">
          {logLines.map((i) => (
            <li key={`${run}-${i}`} className={`tabular-nums ${i === frame ? "text-ink" : ""}`}>
              epoch {String(i * STEP).padStart(3, "0")} · loss {data.train[i].toFixed(4)} · val {data.val[i].toFixed(4)}
            </li>
          ))}
          <li className="text-oxblood">✓ converged · checkpoint saved</li>
        </ol>
      </div>
    </div>
  );
}
