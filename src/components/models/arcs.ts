import { arrival, dot, glow, ink, label, line, mix, ramp, type Draw, type P2 } from "./draw";

const COUNT = 34;

/** About us: many lines from across the world draw together at one company, then spread out to many places in Sri Lanka. */
export const drawArcs: Draw = (f) => {
  const { ctx: c, w, h, t, enter } = f;
  const wide = w > 700;
  const meet: P2 = [w * (wide ? 0.56 : 0.5), h * (wide ? 0.64 : 0.5)];
  // Both halves follow the logo's arrows: down into the middle, then up and away.
  const strand = (i: number) => {
    const u = i / (COUNT - 1);
    const sway = Math.sin(t * 0.35 + i * 0.7) * h * 0.012;
    const from: P2 = [-w * 0.04, h * mix(wide ? 0.4 : 0.02, wide ? 1.12 : 0.95, u) + sway];
    const to: P2 = [w * 1.04, h * mix(-0.02, 1.02, u) + sway];
    const waist = (u - 0.5) * h * 0.02;
    const mid: P2 = [meet[0], meet[1] + waist];
    const bend = h * (0.07 + f.tilt.y * 0.02);
    return (k: number): P2 => {
      const [a, b, m] = k < 0.5 ? [from, mid, k * 2] : [mid, to, k * 2 - 1];
      const e = m * m * (3 - 2 * m);
      return [mix(a[0], b[0], m), mix(a[1], b[1], e) + Math.sin(k * Math.PI) * bend];
    };
  };
  glow(c, [meet[0], meet[1] + h * 0.07], h * 0.34, "blue", 0.28 * enter);
  for (let i = 0; i < COUNT; i++) {
    const at = strand(i);
    const steps = 48;
    for (let s = 0; s < steps; s++) {
      const [a, b] = [s / steps, (s + 1) / steps];
      if (b > enter) break;
      const near = 1 - Math.abs(b - 0.5) * 1.35;
      line(c, [at(a), at(b)], arrival(ramp(b, 0.46, 0.56), 0.2 + near * 0.55), 1.2);
    }
    if (enter < 1) continue;
    for (const offset of [0, 0.47]) {
      const k = (t * 0.045 * (1 + (i % 4) * 0.16) + i * 0.381 + offset) % 1;
      dot(c, at(k), wide ? 3 : 2.2, arrival(ramp(k, 0.46, 0.56), 0.95));
    }
  }
  const q: P2 = [meet[0], meet[1] + h * 0.07];
  glow(c, q, h * 0.1, "teal", 0.7 * enter);
  dot(c, q, h * 0.02 * enter, ink("foam"));
  if (wide) {
    label(f, "Suppliers across the world", [w * 0.23, h * 0.93], { alpha: enter });
    label(f, "Businesses in Sri Lanka", [w * 0.85, h * 0.93], { alpha: enter });
  }
};
