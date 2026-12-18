// Deterministic geometry for the site's figures. Everything is computed
// at build time on the server, so the SVGs ship as static markup.

import field from "./gray-scott-field.json";

type Pt = [number, number];

const r = (n: number) => Math.round(n * 10) / 10;

function polyline(points: Pt[]): string {
  return points.map(([x, y], i) => `${i ? "L" : "M"}${r(x)} ${r(y)}`).join("");
}

/* ---------- Fig. 1: loss landscape with gradient-descent paths ---------- */

// A two-parameter loss: a shallow bowl with a wide, flat minimum, a narrow,
// sharp one, and a ridge between them.
function loss([x, y]: Pt): number {
  const g = (cx: number, cy: number, s: number) => Math.exp(-((x - cx) ** 2 + (y - cy) ** 2) / (2 * s * s));
  return (
    0.045 * ((x + 0.6) ** 2 + 0.8 * y * y) -
    1.6 * g(-0.4, -1.3, 1.15) -
    1.15 * g(-2.3, 1.9, 0.5) +
    0.55 * g(-1.35, 0.35, 0.75)
  );
}

export const FLAT_MIN: Pt = [-0.4, -1.3];
export const SHARP_MIN: Pt = [-2.3, 1.9];

function grad(p: Pt): Pt {
  const e = 1e-4;
  return [
    (loss([p[0] + e, p[1]]) - loss([p[0] - e, p[1]])) / (2 * e),
    (loss([p[0], p[1] + e]) - loss([p[0], p[1] - e])) / (2 * e),
  ];
}

// Gradient descent with momentum: the paths overshoot and curve, which
// reads better than plain steepest descent.
function descend(start: Pt, steps = 420, lr = 0.07, beta = 0.6): Pt[] {
  const out: Pt[] = [start];
  let p = start;
  let v: Pt = [0, 0];
  for (let i = 0; i < steps; i++) {
    const [gx, gy] = grad(p);
    v = [beta * v[0] - lr * gx, beta * v[1] - lr * gy];
    p = [p[0] + v[0], p[1] + v[1]];
    out.push(p);
    if (Math.hypot(v[0], v[1]) < 2e-4 && i > 40) break;
  }
  return out;
}

// Marching squares: iso-lines of f over a grid, joined into polylines.
function contours(f: (p: Pt) => number, toWorld: (px: number, py: number) => Pt, w: number, h: number, step: number, levels: number[]): string {
  const nx = Math.ceil(w / step) + 1;
  const ny = Math.ceil(h / step) + 1;
  const val: number[][] = [];
  for (let j = 0; j < ny; j++) {
    val.push([]);
    for (let i = 0; i < nx; i++) val[j].push(f(toWorld(i * step, j * step)));
  }

  let d = "";
  for (const lv of levels) {
    const segs: [Pt, Pt][] = [];
    const lerp = (a: Pt, b: Pt, va: number, vb: number): Pt => {
      const t = (lv - va) / (vb - va);
      return [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];
    };
    for (let j = 0; j < ny - 1; j++) {
      for (let i = 0; i < nx - 1; i++) {
        const c: Pt[] = [
          [i * step, j * step],
          [(i + 1) * step, j * step],
          [(i + 1) * step, (j + 1) * step],
          [i * step, (j + 1) * step],
        ];
        const v = [val[j][i], val[j][i + 1], val[j + 1][i + 1], val[j + 1][i]];
        const pts: Pt[] = [];
        for (let k = 0; k < 4; k++) {
          const a = v[k];
          const b = v[(k + 1) % 4];
          if ((a < lv) !== (b < lv)) pts.push(lerp(c[k], c[(k + 1) % 4], a, b));
        }
        if (pts.length === 2) segs.push([pts[0], pts[1]]);
        else if (pts.length === 4) segs.push([pts[0], pts[1]], [pts[2], pts[3]]);
      }
    }

    // Chain segments that share endpoints into longer polylines.
    const key = (p: Pt) => `${Math.round(p[0] * 100)},${Math.round(p[1] * 100)}`;
    const ends = new Map<string, number[]>();
    segs.forEach((s, i) => {
      for (const p of s) {
        const k = key(p);
        if (!ends.has(k)) ends.set(k, []);
        ends.get(k)!.push(i);
      }
    });
    const used = new Array(segs.length).fill(false);
    const extend = (line: Pt[]) => {
      for (;;) {
        const tail = line[line.length - 1];
        const next = (ends.get(key(tail)) ?? []).find((i) => !used[i]);
        if (next === undefined) return;
        used[next] = true;
        const [a, b] = segs[next];
        line.push(key(a) === key(tail) ? b : a);
      }
    };
    for (let i = 0; i < segs.length; i++) {
      if (used[i]) continue;
      used[i] = true;
      const line: Pt[] = [segs[i][1]];
      extend(line);
      line.reverse();
      line.push(segs[i][0]);
      line.reverse();
      const forward: Pt[] = [...line].reverse();
      extend(forward);
      d += polyline(forward);
    }
  }
  return d;
}

function arrowhead(pts: Pt[], k: number): string {
  const [x0, y0] = pts[k];
  const [x1, y1] = pts[Math.min(k + 2, pts.length - 1)];
  const ang = Math.atan2(y1 - y0, x1 - x0);
  const L = 5.5;
  const W = 2.6;
  const b1: Pt = [x1 - L * Math.cos(ang) + W * Math.sin(ang), y1 - L * Math.sin(ang) - W * Math.cos(ang)];
  const b2: Pt = [x1 - L * Math.cos(ang) - W * Math.sin(ang), y1 - L * Math.sin(ang) + W * Math.cos(ang)];
  return `M${r(b1[0])} ${r(b1[1])}L${r(x1)} ${r(y1)}L${r(b2[0])} ${r(b2[1])}`;
}

export interface LossLandscape {
  width: number;
  height: number;
  contours: string;
  minorContours: string;
  paths: string[];
  arrows: string[];
  flat: Pt;
  sharp: Pt;
}

export function lossLandscape(width = 720, height = 760): LossLandscape {
  const kx = width / 8.4;
  const ky = height / 9.6;
  const sx = (x: number) => width / 2 + x * kx;
  const sy = (y: number) => height / 2 - y * ky;
  const toWorld = (px: number, py: number): Pt => [(px - width / 2) / kx, -(py - height / 2) / ky];
  const toScreen = (pts: Pt[]) => pts.map(([x, y]) => [sx(x), sy(y)] as Pt);

  // Contours every 0.1; every fifth one is drawn heavier.
  const major: number[] = [];
  const minor: number[] = [];
  for (let i = 0; i < 30; i++) (i % 5 === 0 ? major : minor).push(-1.45 + i * 0.1);

  // Starting points spread round the edge of the plot.
  const seeds: Pt[] = [];
  for (let i = 0; i < 7; i++) seeds.push([4.0, -4.3 + (i / 6) * 8.6]);
  for (let i = 0; i < 5; i++) {
    const t = -1.2 + (i / 4) * 5;
    seeds.push([t, 4.6], [-t * 0.8, -4.6]);
  }
  seeds.push([-3.8, 0.3], [-3.6, 3.4]);

  const paths: string[] = [];
  const arrows: string[] = [];
  seeds.forEach((s, i) => {
    const pts = toScreen(descend(s));
    paths.push(polyline(pts));
    if (i % 2 === 0 && pts.length > 30) arrows.push(arrowhead(pts, 6 + ((i * 7) % 10)));
  });

  return {
    width,
    height,
    contours: contours(loss, toWorld, width, height, 9, major),
    minorContours: contours(loss, toWorld, width, height, 9, minor),
    paths,
    arrows,
    flat: [sx(FLAT_MIN[0]), sy(FLAT_MIN[1])],
    sharp: [sx(SHARP_MIN[0]), sy(SHARP_MIN[1])],
  };
}

// The masthead mark: a few contour rings round the flat minimum.
export function lossMark(size = 40): string {
  const span = 3.4;
  const toWorld = (px: number, py: number): Pt => [
    FLAT_MIN[0] + (px / size - 0.5) * span,
    FLAT_MIN[1] - (py / size - 0.5) * span,
  ];
  return contours(loss, toWorld, size, size, 1, [-1.4, -1.1, -0.8]);
}

/* ---------- Fig. 2: Gray–Scott pattern from the reference solver ---------- */

// lib/gray-scott-field.json is written by scripts/gray-scott.mjs, which runs
// the solver once; here we only trace its contours.

export interface GrayScott {
  width: number;
  height: number;
  outer: string; // v = 0.12, the soft edge of each stripe
  inner: string; // v = 0.26, the stripe's core
  F: number;
  k: number;
  steps: number;
}

let grayScottCache: GrayScott | null = null;

export function grayScott(width = 450, height = 300): GrayScott {
  if (grayScottCache) return grayScottCache;
  const { W, H, scale, data } = field;
  const raw = Buffer.from(data, "base64");
  const at = (x: number, y: number) => raw[((y + H) % H) * W + ((x + W) % W)] / scale;
  // Bilinear sample of the periodic field, one grid cell per (width / W) px.
  const sample = ([gx, gy]: Pt) => {
    const x0 = Math.floor(gx), y0 = Math.floor(gy);
    const tx = gx - x0, ty = gy - y0;
    return (
      at(x0, y0) * (1 - tx) * (1 - ty) + at(x0 + 1, y0) * tx * (1 - ty) +
      at(x0, y0 + 1) * (1 - tx) * ty + at(x0 + 1, y0 + 1) * tx * ty
    );
  };
  const toGrid = (px: number, py: number): Pt => [(px / width) * W, (py / height) * H];
  const step = width / W;
  grayScottCache = {
    width,
    height,
    outer: contours(sample, toGrid, width, height, step, [0.12]),
    inner: contours(sample, toGrid, width, height, step, [0.26]),
    F: field.F,
    k: field.k,
    steps: field.steps,
  };
  return grayScottCache;
}

/* ---------- Fig. 1: the Lorenz attractor ---------- */

// Lorenz's 1963 model of convection, with his parameters. One trajectory,
// integrated with RK4 and projected onto the x–z plane: the familiar two
// wings round the fixed points C⁺ and C⁻.
const SIGMA = 10;
const RHO = 28;
const BETA = 8 / 3;

type V3 = [number, number, number];

function lorenzStep([x, y, z]: V3, dt: number): V3 {
  const f = ([a, b, c]: V3): V3 => [SIGMA * (b - a), a * (RHO - c) - b, a * b - BETA * c];
  const add = (p: V3, q: V3, s: number): V3 => [p[0] + q[0] * s, p[1] + q[1] * s, p[2] + q[2] * s];
  const k1 = f([x, y, z]);
  const k2 = f(add([x, y, z], k1, dt / 2));
  const k3 = f(add([x, y, z], k2, dt / 2));
  const k4 = f(add([x, y, z], k3, dt));
  return [
    x + (dt / 6) * (k1[0] + 2 * k2[0] + 2 * k3[0] + k4[0]),
    y + (dt / 6) * (k1[1] + 2 * k2[1] + 2 * k3[1] + k4[1]),
    z + (dt / 6) * (k1[2] + 2 * k2[2] + 2 * k3[2] + k4[2]),
  ];
}

export interface Lorenz {
  width: number;
  height: number;
  /** The orbit, cut into consecutive pieces so it can draw in a few strokes. */
  orbit: string[];
  /** Short stretches of the orbit, about one turn each, for the glints. */
  glints: string[];
  /** Screen positions of the fixed points C⁻ and C⁺. */
  fixed: [Pt, Pt];
}

export function lorenz(width = 720, height = 760, steps = 3600, pieces = 12): Lorenz {
  const kx = width / 46;
  const kz = height / 56;
  const to = ([x, , z]: V3): Pt => [width * 0.52 + x * kx, height - 34 - z * kz];

  let p: V3 = [0.1, 0, 14];
  for (let i = 0; i < 300; i++) p = lorenzStep(p, 0.01); // settle onto the attractor
  const pts: Pt[] = [];
  for (let i = 0; i < steps; i++) {
    p = lorenzStep(p, 0.01);
    pts.push(to(p));
  }

  const size = Math.ceil(pts.length / pieces);
  const orbit: string[] = [];
  for (let i = 0; i < pts.length; i += size) orbit.push(polyline(pts.slice(i, i + size + 1)));

  const glints = [0.18, 0.47, 0.76].map((t) => {
    const s = Math.floor(t * pts.length);
    return polyline(pts.slice(s, s + 90));
  });

  const c = Math.sqrt(BETA * (RHO - 1));
  return { width, height, orbit, glints, fixed: [to([-c, 0, RHO - 1]), to([c, 0, RHO - 1])] };
}
