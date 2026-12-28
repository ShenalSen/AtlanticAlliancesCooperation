import { TAU, arrival, box, camera, clamp, dot, glow, ink, label, line, ramp, rings, type Draw, type P2, type P3 } from "./draw";

/** Suppliers as lights on a wide disc. Fixed pseudo-random places, so the drawing is the same every time. */
const noise = (i: number, k: number) => Math.abs(Math.sin(i * 12.9898 + k * 78.233) * 43758.5453) % 1;
const lights = Array.from({ length: 230 }, (_, i) => ({ r: 1.25 + Math.sqrt(noise(i, 1)) * 5.4, a: noise(i, 2) * TAU, y: (noise(i, 3) - 0.5) * 0.7, size: 1.4 + noise(i, 4) * 1.6 }));
const matches = [7, 23, 48, 71, 112, 156, 201];
const chosen = 71;

/** Sourcing and trade: a request goes out, the suppliers that fit light up, and one is chosen. */
export const drawMatching: Draw = (f) => {
  const { ctx: c, w, h, t, stage, p, enter } = f;
  const wide = w > 700;
  const cam = camera({ cx: w * 0.5, cy: h * 0.5, scale: Math.max(w * 0.86, h * 0.92), eye: [f.tilt.x * 0.8, 5.2 - f.tilt.y * 0.5, -8.4], target: [0, 0, 0.4] });
  const spin = t * 0.035;
  const fade = 1 - ramp(stage + p, 2.93, 3);
  const put = (r: number, a: number, y = 0): P3 => [Math.cos(a + spin) * r, y, Math.sin(a + spin) * r];

  for (let i = 1; i <= 7; i++) {
    const pts = Array.from({ length: 73 }, (_, j): P2 => cam.project(put(i * 0.96, (j / 72) * TAU * enter)));
    line(c, pts, ink("edge", 0.42 - i * 0.045));
  }
  for (let i = 0; i < 12; i++) line(c, [cam.project(put(0.96, (i / 12) * TAU)), cam.project(put(6.7 * enter, (i / 12) * TAU))], ink("edge", 0.13));

  const sweep = stage === 0 ? 0 : stage === 1 ? ramp(p, 0.02, 0.8) * 7.2 : 99;
  if (stage === 1 && p < 0.84) {
    const pts = Array.from({ length: 73 }, (_, j): P2 => cam.project(put(sweep, (j / 72) * TAU)));
    line(c, pts, ink("blue", 1 - ramp(p, 0.7, 0.84)), 3);
  }

  const linked = stage === 2 ? ramp(p, 0.03, 0.3) : 0;
  const deal = stage === 2 ? ramp(p, 0.36, 0.72) : 0;
  const centre: P3 = [0, 0.45, 0];
  matches.forEach((m) => {
    const l = lights[m];
    const at = put(l.r, l.a, l.y);
    if (!linked || (m === chosen && deal)) return;
    const end: P3 = [at[0] * (1 - linked), at[1] + (0.45 - at[1]) * linked, at[2] * (1 - linked)];
    line(c, [cam.project(at), cam.project(end)], ink("blue", 0.45 * fade * (1 - deal * 0.6)), 1.4);
  });

  lights.forEach((l, i) => {
    const at = put(l.r, l.a, l.y);
    const q = cam.project(at);
    const near = clamp(1.5 - cam.depth(at) / 14, 0.25, 1);
    const fits = matches.includes(i);
    const found = l.r < sweep;
    const seen = clamp(enter * 2 - l.r * 0.16);
    if (fits && found) {
      const best = i === chosen && deal > 0;
      if (best || stage === 1) glow(c, q, (best ? 46 : 26) * near, "blue", 0.55 * fade);
      dot(c, q, (best ? 9 : 6.5) * near, ink("blue", fade));
      dot(c, q, 2.4 * near, ink("foam", fade));
    } else dot(c, q, l.size * near * (wide ? 1.15 : 0.9), ink("mist", (found ? 0.34 : 0.72) * near * seen));
  });

  if (deal) {
    const l = lights[chosen];
    const at = put(l.r, l.a, l.y);
    // The goods set out from the chosen supplier and turn teal as they arrive.
    for (let i = 0; i < 40; i++) {
      const [a, b] = [i / 40, (i + 1) / 40];
      if (b > deal) break;
      const on = (k: number): P2 => cam.project([at[0] * (1 - k), at[1] + (0.45 - at[1]) * k + Math.sin(k * Math.PI) * 1.1, at[2] * (1 - k)]);
      line(c, [on(a), on(b)], arrival(ramp(b, 0.72, 0.95), fade), 3.5);
    }
    label(f, "The right supplier", [cam.project(at)[0], cam.project(at)[1] - 24], { alpha: deal * fade });
  }

  const q = cam.project([0, 0, 0]);
  rings(c, q, h * 0.13, 0.56, t, stage === 0 ? enter : 0.4);
  glow(c, cam.project(centre), h * 0.16, "teal", 0.4 * enter);
  c.save();
  c.globalAlpha = enter;
  box(c, cam, centre, [0.85, 0.72, 0.85], { stroke: ink("night"), fill: ink("teal"), top: ink("teal"), width: 2 });
  line(c, [cam.project([0, 0.82, -0.43]), cam.project([0, 0.82, 0.43])], ink("night", 0.7), 2);
  c.restore();
  label(f, "What you need", [q[0], q[1] + h * 0.075], { alpha: enter });
};
