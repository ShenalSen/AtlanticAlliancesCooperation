import { TAU, dot, ink, mix, ramp, type Draw, type P2 } from "./draw";

const FILAMENTS = 6;

/** Why choose us: five strands twist into one rope. The strand being read is lit. */
export const drawRope: Draw = (f) => {
  const { ctx: c, w, h, t, stage, enter } = f;
  const wide = w > 700;
  const cy = h * (wide ? 0.585 : 0.5);
  const spread = wide ? 0.082 : 0.185;
  const steps = 72;
  const end = w * 1.04 * enter;
  const point = (s: number, fil: number, k: number): { at: P2; depth: number } => {
    const x = mix(-w * 0.04, w * 1.04, k);
    const twist = ramp(k, 0.12, 0.62);
    const phase = k * 17 - t * 0.35 + (s / 5) * TAU;
    const apart = (s - 2) * h * spread * (1 - twist) + Math.sin(k * 7 + s * 1.3 + t * 0.4) * h * 0.016 * (1 - twist);
    const radius = h * 0.105 * twist;
    const own = (fil / FILAMENTS) * TAU + k * 34 + t * 0.5;
    const thick = h * mix(0.02, 0.043, twist);
    return { at: [x, cy + apart + Math.sin(phase) * radius + Math.sin(own) * thick], depth: Math.cos(phase) * twist + Math.cos(own) * 0.3 };
  };
  const colour = (s: number) => {
    const lit = s === stage;
    const g = c.createLinearGradient(0, 0, w, 0);
    g.addColorStop(0, ink(lit ? "blue" : "edge"));
    g.addColorStop(0.55, ink(lit ? "blue" : "edge"));
    g.addColorStop(0.92, ink("teal"));
    return g;
  };
  const paint = Array.from({ length: 5 }, (_, s) => colour(s));
  // Far side first, then the near side on top.
  for (const front of [false, true]) {
    for (let s = 0; s < 5; s++) {
      const lit = s === stage;
      c.strokeStyle = paint[s];
      c.lineWidth = lit ? 2.6 : 1.5;
      c.globalAlpha = front ? 1 : 0.36;
      c.beginPath();
      for (let fil = 0; fil < FILAMENTS; fil++) {
        let on = false;
        for (let i = 0; i <= steps; i++) {
          const { at, depth } = point(s, fil, i / steps);
          if (at[0] > end) break;
          if (depth >= 0 === front) {
            if (on) c.lineTo(...at);
            else c.moveTo(...at);
            on = true;
          } else on = false;
        }
      }
      c.stroke();
    }
  }
  c.globalAlpha = 1;
  if (enter < 1) return;
  for (let s = 0; s < 5; s++) {
    for (let i = 0; i < 5; i++) {
      const k = (t * 0.05 + i / 5 + s * 0.13) % 1;
      const { at, depth } = point(s, i, k);
      dot(c, at, s === stage ? 4 : 2.4, ink(k > 0.7 ? "teal" : s === stage ? "foam" : "mist", depth > 0 ? 1 : 0.4));
    }
  }
};
