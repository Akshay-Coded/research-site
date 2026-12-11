// Runs the Gray–Scott reaction-diffusion solver once and saves the final
// v field for Fig. 2 (lib/gray-scott-field.json). Run: node scripts/gray-scott.mjs
//
//   du/dt = Du ∇²u − uv² + F(1 − u)
//   dv/dt = Dv ∇²v + uv² − (F + k)v
//
// Explicit Euler, dt = 1, 9-point Laplacian, periodic boundary.
import { writeFileSync } from "node:fs";

const W = 150, H = 100, STEPS = 6000;
const Du = 1.0, Dv = 0.5, F = 0.0545, k = 0.062, SEED = 11;

function mulberry32(seed) {
  return () => {
    seed |= 0; seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

let u = new Float64Array(W * H).fill(1), v = new Float64Array(W * H);
let nu = new Float64Array(W * H), nv = new Float64Array(W * H);
const rand = mulberry32(SEED);
for (let s = 0; s < 14; s++) {
  const cx = Math.floor(rand() * W), cy = Math.floor(rand() * H);
  for (let dy = -3; dy <= 3; dy++)
    for (let dx = -3; dx <= 3; dx++) {
      const i = ((cy + dy + H) % H) * W + ((cx + dx + W) % W);
      u[i] = 0.5; v[i] = 0.25 + rand() * 0.1;
    }
}
const lap = (a, i, x, y0, ym, yp, xm, xp) =>
  -a[i] + 0.2 * (a[y0 + xm] + a[y0 + xp] + a[ym + x] + a[yp + x]) + 0.05 * (a[ym + xm] + a[ym + xp] + a[yp + xm] + a[yp + xp]);
for (let n = 0; n < STEPS; n++) {
  for (let y = 0; y < H; y++) {
    const ym = ((y - 1 + H) % H) * W, y0 = y * W, yp = ((y + 1) % H) * W;
    for (let x = 0; x < W; x++) {
      const xm = (x - 1 + W) % W, xp = (x + 1) % W, i = y0 + x;
      const r = u[i] * v[i] * v[i];
      nu[i] = u[i] + Du * lap(u, i, x, y0, ym, yp, xm, xp) - r + F * (1 - u[i]);
      nv[i] = v[i] + Dv * lap(v, i, x, y0, ym, yp, xm, xp) + r - (F + k) * v[i];
    }
  }
  [u, nu] = [nu, u];
  [v, nv] = [nv, v];
}

// Quantise v (range about 0–0.5) to one byte per cell.
const bytes = Buffer.from(Array.from(v, (x) => Math.max(0, Math.min(255, Math.round(x * 500)))));
writeFileSync(
  new URL("../lib/gray-scott-field.json", import.meta.url),
  JSON.stringify({ W, H, F, k, Du, Dv, steps: STEPS, seed: SEED, scale: 500, data: bytes.toString("base64") }) + "\n",
);
console.log("wrote lib/gray-scott-field.json");
