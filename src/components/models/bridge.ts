import { arrival, box, camera, clamp, dot, face, glow, ink, label, line, mix, ramp, type Draw, type P2, type P3 } from "./draw";

/** Five spans, 3 units wide, so that each tower stands above its card on wide screens. */
const SPAN = 3;
const tower = (i: number) => (i - 2) * SPAN;
const END = SPAN * 2.5;
const CABLES = 9;
const SIDE = 0.55;

/** Why choose us: a bridge from suppliers abroad to Sri Lanka. Each reason raises one tower and its cables, and the goods move on. */
export const drawBridge: Draw = (f) => {
  const { ctx: c, w, h, t, stage, p, enter } = f;
  const wide = w > 700;
  const D = 15;
  // Same width as the row of cards: `shell` in globals.css, at most 2080 pixels with its side padding.
  const row = Math.min(w, 2080) - 2 * clamp(w * 0.045, 20, 88);
  const unit = (wide ? row / 2 + 5 : w * 0.47) / END;
  // The cards take about 230 pixels at the bottom of a wide screen. The shore labels need 60 more above them.
  const labelled = !wide || h > 740;
  const deckY = !wide ? h * 0.66 : labelled ? Math.min(h * 0.665, h - 292) : h * 0.665;
  // On wide screens the towers stop below the page title, which ends about 275 pixels down.
  const tall = clamp(Math.min(h * (wide ? 0.29 : 0.42), wide ? deckY - 275 : h) / unit, 1.3, 5);
  const eye: P3 = [f.tilt.x * 0.9, 2.3 - f.tilt.y * 0.35, -D];
  const cam = camera({ cx: w * 0.5, cy: deckY, scale: unit * D, eye, target: [0, 0, 0] });
  const fade = 1 - ramp(stage + p, 4.94, 5);
  const shore = (x: number) => ramp(x, END - 2.4, END - 0.4);

  // Moonlight on the horizon, then the sea coming towards the viewer.
  const horizon = cam.project([0, 0, 400])[1];
  const sky = c.createLinearGradient(0, horizon - h * 0.2, 0, horizon + h * 0.16);
  sky.addColorStop(0, ink("blue", 0));
  sky.addColorStop(0.55, ink("blue", 0.13 * enter));
  sky.addColorStop(1, ink("blue", 0));
  c.fillStyle = sky;
  c.fillRect(0, horizon - h * 0.2, w, h * 0.36);
  for (let i = 0; i < 30; i++) {
    const z = -8.5 + 70 * (i / 29) ** 2.4;
    const reach = (w / unit) * 0.56 * ((D + z) / D);
    const pts = Array.from({ length: 49 }, (_, j): P2 => {
      const x = mix(-reach, reach, j / 48);
      const near = clamp(1 - z / 26);
      return cam.project([x, -1.05 + near * (0.055 * Math.sin(x * 1.7 + t * 0.9 + i) + 0.035 * Math.sin(x * 3.1 - t * 0.7 + i * 2.1)), z]);
    });
    line(c, pts, ink("blue", enter * (0.36 - 0.26 * (i / 29))));
  }

  // The two shores, with buildings behind the ends of the bridge.
  const land = (side: -1 | 1) => {
    const tone = side < 0 ? "blue" : "teal";
    const reached = side < 0 || (stage === 4 && p > 0.8);
    const edge = side * (END + 0.15);
    const far = side * (END + 9);
    const top: P3[] = [[edge, -0.12, -1.6], [far, -0.12, -1.6], [far, -0.12, 9], [edge + side * -1.6, -0.12, 9]];
    face(c, top.map(cam.project), ink("deep"), ink(tone, 0.9 * enter), 1.6);
    face(c, ([[edge, -0.12, -1.6], [far, -0.12, -1.6], [far, -1.05, -1.6], [edge, -1.05, -1.6]] as P3[]).map(cam.project), ink("shelf"), ink(tone, 0.9 * enter), 1.6);
    const blocks: [number, number, number, number][] = [[-1.0, 8, 0.9, 1.6], [0.1, 7.6, 0.9, 2.3], [1.2, 7.8, 1, 1.4], [-0.35, 4.6, 0.8, 1.15], [0.75, 4.4, 0.9, 1.75], [1.9, 4.6, 0.9, 1.2]];
    for (const [dx, z, bw, bh] of blocks) {
      const x = side * (END + 0.55 + dx);
      box(c, cam, [x, (bh * enter) / 2 - 0.12, z], [bw, bh * enter, 0.8], { stroke: ink(tone, 0.85), fill: ink(reached ? "line" : "deep"), width: 1.4 });
      for (let r = 0; r < Math.floor(bh / 0.34) - 1; r++) for (const k of [-0.25, 0, 0.25]) dot(c, cam.project([x + k * bw, bh - 0.42 - r * 0.34, z - 0.42]), 1.7, reached ? ink("foam", enter) : ink("edge", enter));
    }
  };
  land(-1);
  land(1);

  // How far each part has been built.
  const built = (i: number, from: number, to: number) => (i < stage ? 1 : i > stage ? 0 : ramp(p, from, to));
  const spanTo = (i: number) => mix(tower(i) - SPAN / 2, tower(i) + SPAN / 2, built(i, 0.02, 0.32));

  // Plan of the parts still to come: faint and dashed.
  c.save();
  c.setLineDash([5, 7]);
  for (let i = stage; i < 5; i++) {
    const [x, a] = [tower(i), 0.7 * enter];
    line(c, [cam.project([x - SPAN / 2, 0, 0]), cam.project([x + SPAN / 2, 0, 0])], ink("edge", a), 1.4);
    line(c, [cam.project([x - 0.16, -1, 0]), cam.project([x, tall, 0]), cam.project([x + 0.16, -1, 0])], ink("edge", a), 1.2);
    for (const side of [-1, 1]) line(c, [cam.project([x, tall * 0.94, 0]), cam.project([x + side * SPAN * 0.47, 0, 0])], ink("edge", a * 0.7), 1);
  }
  c.restore();

  // Lorry: rests under each tower, and drives off the end after the last.
  const rest = (i: number) => (i < 0 ? -END - 1.1 : i === 4 ? END + 1 : tower(i) + 0.62);
  const x = mix(rest(stage - 1), rest(stage), ramp(p, 0.36, 0.92));

  const cables = (i: number, z: number, near: boolean) => {
    const grow = built(i, 0.24, 0.62);
    if (!grow) return;
    const active = i === stage;
    const passed = x > tower(i) - SPAN / 2;
    for (let k = 1; k <= CABLES; k++) {
      const show = clamp(grow * (CABLES + 2) - k + 1);
      if (!show) continue;
      const high = tall * mix(0.62, 0.97, k / CABLES);
      for (const side of [-1, 1]) {
        const foot = tower(i) + side * (k / CABLES) * SPAN * 0.48;
        const top: P3 = [tower(i), high, 0];
        const end: P3 = [mix(tower(i), foot, show), mix(high, 0, show), z * show];
        const alpha = (active ? 1 : passed ? 0.66 : 0.5) * (near ? 1 : 0.5);
        line(c, [cam.project(top), cam.project(end)], arrival(shore(foot), alpha * fade), active ? 1.7 : 1.15);
      }
    }
  };
  const leg = (i: number, z: number) => {
    const up = built(i, 0.04, 0.34);
    if (!up) return;
    const lit = i === stage;
    const at = (k: number, dx: number): P2 => cam.project([tower(i) + dx * mix(1.5, 0.75, k), mix(-1.05, tall, k), z * (1 - k * 0.94)]);
    const shape = [at(0, -0.085), at(0, 0.085), at(up, 0.085), at(up, -0.085)];
    c.save();
    c.globalAlpha = fade;
    face(c, shape, ink(lit ? "line" : "shelf"), lit ? ink("foam") : ink("mist", 0.85), lit ? 2 : 1.4);
    c.restore();
  };
  const deck = (i: number) => {
    const to = spanTo(i);
    const from = tower(i) - SPAN / 2;
    if (to - from < 0.02) return;
    c.save();
    c.globalAlpha = fade;
    face(c, ([[from, 0, -SIDE], [to, 0, -SIDE], [to, 0, SIDE], [from, 0, SIDE]] as P3[]).map(cam.project), ink("shelf"));
    face(c, ([[from, 0, -SIDE], [to, 0, -SIDE], [to, -0.13, -SIDE], [from, -0.13, -SIDE]] as P3[]).map(cam.project), ink("line"));
    const steps = 8;
    for (let s = 0; s < steps; s++) {
      const [a, b] = [mix(from, to, s / steps), mix(from, to, (s + 1) / steps)];
      const tone = arrival(shore(b), i === stage ? 1 : 0.8);
      line(c, [cam.project([a, 0, -SIDE]), cam.project([b, 0, -SIDE])], tone, i === stage ? 3 : 2);
      line(c, [cam.project([a, 0, SIDE]), cam.project([b, 0, SIDE])], tone, 1.4);
    }
    for (let s = 0; s < 6; s++) {
      const lamp = from + ((s + 0.5) / 6) * SPAN;
      if (lamp < to) dot(c, cam.project([lamp, 0.03, -SIDE]), 2.1, ink("foam"));
    }
    c.restore();
  };

  if (built(stage, 0.04, 0.34)) glow(c, cam.project([tower(stage), tall * 0.55, 0]), unit * 2, stage === 4 ? "teal" : "blue", 0.2 * fade);
  for (let i = 0; i <= stage; i++) {
    leg(i, SIDE + 0.12);
    cables(i, SIDE, false);
  }
  for (let i = 0; i <= stage; i++) deck(i);

  // Goods on the move: blue over the sea, teal once they reach Sri Lanka.
  {
    const home = shore(x);
    const s = wide ? 1 : 1.35;
    c.save();
    c.globalAlpha = enter * fade;
    glow(c, cam.project([x, 0.35, 0]), unit * 1.15, home > 0.5 ? "teal" : "blue", 0.5);
    for (const dx of [-0.42, -0.24, 0.2, 0.58]) dot(c, cam.project([x + dx * s, 0.06, -0.2]), unit * 0.055 * s, ink("mist"));
    box(c, cam, [x - 0.1 * s, 0.33 * s, 0], [0.95 * s, 0.38 * s, 0.4], { stroke: ink("night"), fill: arrival(home), top: arrival(home), width: 1.4, ribs: 8 });
    box(c, cam, [x + 0.55 * s, 0.28 * s, 0], [0.27 * s, 0.36 * s, 0.4], { stroke: ink("foam"), fill: ink("shelf"), top: ink("line"), width: 1.4 });
    c.restore();
  }
  for (let i = 0; i <= stage; i++) {
    cables(i, -SIDE, true);
    leg(i, -SIDE - 0.12);
    if (built(i, 0.04, 0.34) === 1) dot(c, cam.project([tower(i), tall + 0.04, 0]), i === stage ? 5 : 3.2, arrival(shore(tower(i) + 1), fade));
  }

  // Lights of the finished towers in the water.
  for (let i = 0; i <= stage; i++) {
    const on = built(i, 0.3, 0.6) * fade;
    if (!on) continue;
    for (let k = 0; k < 7; k++) {
      const z = -2.2 - k * 0.85;
      const half = (0.42 - k * 0.035) * (0.75 + 0.25 * Math.sin(t * 1.6 + k * 1.9 + i));
      line(c, [cam.project([tower(i) - half, -1.05, z]), cam.project([tower(i) + half, -1.05, z])], arrival(shore(tower(i) + 1), 0.5 * on * (1 - k / 8)), 2);
    }
  }

  if (!labelled) return;
  const y = deckY + (wide ? 29 : h * 0.24);
  const pad = wide ? (w - row) / 2 : 20;
  label(f, wide ? "Suppliers" : "Suppliers abroad", [pad, Math.min(y, h - 16)], { align: "left", alpha: enter });
  label(f, "Sri Lanka", [w - pad, Math.min(y, h - 16)], { align: "right", alpha: enter });
};
