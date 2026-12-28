import { arrival, clamp, dot, face, glow, ink, label, line, mix, ramp, type Draw, type P2 } from "./draw";

/** Freight forwarding: a cut through sky and sea. Stage 0 follows the ship, stage 1 the plane, between the same two shores. */
export const drawCrossing: Draw = (f) => {
  const { ctx: c, w, h, t, enter, stage, p } = f;
  const u = Math.min(w, h * 1.5);
  const sea = h * 0.58;
  const left = Math.max(w * 0.1, 74);
  const right = w - left;
  const bySea = stage === 0;
  const wave = (x: number, k = 1) => sea + k * (h * 0.006 * Math.sin(x * 0.016 + t * 1.2) + h * 0.004 * Math.sin(x * 0.031 - t * 0.9));

  // Sky: lines of equal height, curved like the horizon.
  for (let i = 0; i < 9; i++) {
    const y = h * (0.06 + i * 0.056);
    const pts = Array.from({ length: 41 }, (_, j): P2 => [(j / 40) * w * enter, y + h * 0.05 * ((j / 40 - 0.5) * 2) ** 2]);
    line(c, pts, ink("edge", bySea ? 0.13 : 0.26));
  }
  // Sea bed: depth lines, deep in the middle and rising to both shores.
  const bed = (x: number) => {
    const k = clamp(Math.min(x - left * 0.7, w - left * 0.7 - x) / (w * 0.2));
    return ramp(k, 0, 1) * (0.86 + 0.09 * Math.sin(x * 0.006 + 1) + 0.05 * Math.sin(x * 0.017));
  };
  for (let i = 1; i <= 15; i++) {
    const pts = Array.from({ length: 81 }, (_, j): P2 => {
      const x = (j / 80) * w * enter;
      return [x, sea + bed(x) * (h - sea) * (i / 15) * 0.98 + (1 - i / 15) * (wave(x) - sea)];
    });
    line(c, pts, ink("blue", (bySea ? 0.5 : 0.24) * (1 - i / 22)));
  }
  line(c, Array.from({ length: 121 }, (_, j): P2 => [(j / 120) * w * enter, wave((j / 120) * w)]), ink("foam", 0.8), 2);

  // The two shores.
  const block = (x: number, bw: number, bh: number, color: string) => {
    const y = sea - h * 0.012;
    face(c, [[x, y], [x + bw, y], [x + bw, y - bh], [x, y - bh]], ink("deep"), color, 1.6);
    for (let r = 1; r * 13 < bh - 6; r++) for (let q = 1; q * 13 < bw - 4; q++) dot(c, [x + q * 13, y - bh + r * 13], 1.5, color);
  };
  const shore = (from: number, to: number, color: string) => {
    face(c, [[from, sea - h * 0.012], [to, sea - h * 0.012], [to, h], [from, h]], ink("deep"));
    line(c, [[from, sea - h * 0.012], [to, sea - h * 0.012]], color, 3);
  };
  shore(0, left * 0.92, ink("blue"));
  shore(w - left * 0.92, w, ink("teal"));
  [0.1, 0.36, 0.62].forEach((k, i) => {
    block(left * k, left * 0.2, h * [0.1, 0.15, 0.08][i] * enter, ink("blue"));
    block(w - left * (k + 0.2), left * 0.2, h * [0.12, 0.08, 0.16][i] * enter, ink("teal"));
  });
  label(f, "Supplier", [left * 0.5, sea + h * 0.035], { alpha: enter });
  label(f, "Sri Lanka", [w - left * 0.5, sea + h * 0.035], { alpha: enter });

  // The plane's path climbs, cruises and lands.
  const flight = (k: number): P2 => {
    const x = mix(left, right, k);
    const climb = Math.min(ramp(k, 0, 0.26), 1 - ramp(k, 0.74, 1));
    return [x, mix(sea - h * 0.03, h * 0.2, climb)];
  };
  const path = (at: (k: number) => P2, k: number, on: boolean) => {
    const n = 70;
    for (let i = 0; i < n; i++) {
      const [a, b] = [i / n, (i + 1) / n];
      if (b > enter) break;
      const done = on && b <= k;
      if (!done && i % 2) continue;
      line(c, [at(a), at(b)], done ? arrival(ramp(b, 0.8, 0.95)) : ink("mist", on ? 0.6 : 0.3), done ? 3.5 : 1.5);
    }
  };
  const loop = (k: number) => clamp((k - 0.04) / 0.86);
  const flown = bySea ? 0.5 : loop((p * 2) % 1);
  const sailed = bySea ? loop(p) : 0.42;
  const voyage = (k: number): P2 => [mix(left, right, k), sea + h * 0.0];
  path(flight, flown, !bySea);
  path((k) => [voyage(k)[0], wave(voyage(k)[0])], sailed, bySea);

  // Plane, pointing along its path.
  {
    const at = flight(flown);
    const next = flight(Math.min(1, flown + 0.01));
    const before = flight(Math.max(0, flown - 0.01));
    const s = u * 0.052;
    const alpha = (bySea ? 0.55 : 1) * enter;
    if (!bySea) glow(c, at, s * 2.1, flown > 0.88 ? "teal" : "blue", 0.35);
    c.save();
    c.globalAlpha = alpha;
    c.translate(...at);
    c.rotate(Math.atan2(next[1] - before[1], next[0] - before[0]));
    c.scale(s, s);
    const body: P2[] = [[1.35, 0.02], [1.15, -0.13], [0.75, -0.2], [-0.9, -0.2], [-1.25, -0.72], [-1.5, -0.72], [-1.38, -0.08], [-0.9, 0.12], [0.8, 0.16], [1.2, 0.12]];
    face(c, body, ink("shelf"), ink("foam"), 0.05);
    face(c, [[0.25, 0.04], [-0.55, 0.52], [-0.8, 0.52], [-0.4, 0.04]], ink("line"), ink("foam"), 0.05);
    face(c, [[-1.0, -0.05], [-1.42, 0.12], [-1.55, 0.12], [-1.3, -0.05]], ink("line"), ink("foam"), 0.05);
    for (let i = 0; i < 9; i++) dot(c, [0.72 - i * 0.17, -0.07], 0.035, ink("foam"));
    c.restore();
  }
  // Ship, riding the waves.
  {
    const x = mix(left + u * 0.07, right - u * 0.07, sailed);
    const s = u * 0.062;
    const y = wave(x);
    if (bySea) glow(c, [x, y - s * 0.6], s * 2.6, sailed > 0.88 ? "teal" : "blue", 0.35);
    c.save();
    c.globalAlpha = (bySea ? 1 : 0.55) * enter;
    c.translate(x, y + s * 0.12);
    c.rotate((wave(x + 40) - wave(x - 40)) / 160);
    c.scale(s, s);
    for (let col = 0; col < 7; col++) {
      for (let row = 0; row < [2, 3, 3, 4, 3, 3, 2][col]; row++) {
        const mine = bySea && col === 3 && row === 3;
        const [bx, by] = [-0.98 + col * 0.36, -0.62 - row * 0.24];
        face(c, [[bx, by], [bx + 0.34, by], [bx + 0.34, by + 0.22], [bx, by + 0.22]], mine ? arrival(ramp(sailed, 0.8, 0.95)) : ink(["shelf", "line", "edge"][(col * 2 + row) % 3] as "shelf"), ink("mist"), 0.025);
      }
    }
    face(c, [[-1.62, -0.38], [-1.62, -1.45], [-1.5, -1.45], [-1.5, -1.62], [-1.2, -1.62], [-1.2, -1.45], [-1.1, -1.45], [-1.1, -0.38]], ink("shelf"), ink("foam"), 0.045);
    for (let i = 0; i < 4; i++) dot(c, [-1.52 + i * 0.11, -1.3], 0.03, ink("foam"));
    face(c, [[-1.8, -0.4], [1.62, -0.4], [2, -0.62], [1.62, 0.24], [-1.62, 0.24]], ink("line"), ink("foam"), 0.05);
    line(c, [[-1.72, -0.1], [1.72, -0.1]], ink("mist"), 0.03);
    c.restore();
  }
};
