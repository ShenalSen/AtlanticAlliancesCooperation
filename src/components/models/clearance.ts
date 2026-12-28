import { arrival, box, camera, clamp, dot, face, glow, ink, label, line, mix, ramp, type Draw, type P2, type P3 } from "./draw";

const papers = ["Invoice", "Packing list", "Bill of lading", "Declaration"];

/** Customs clearance: papers line up, each is checked, then the gate opens and the goods pass from blue to teal. */
export const drawClearance: Draw = (f) => {
  const { ctx: c, w, h, t, stage, p, enter } = f;
  const wide = w > 700;
  const cam = camera({
    cx: w * 0.5,
    cy: h * (wide ? 0.6 : 0.62),
    scale: wide ? Math.min(w * 0.6, h * 1.05) : w * 0.98,
    eye: [f.tilt.x * 1.1, 2.6 - f.tilt.y * 0.4, -10.5],
    target: [0, 1.35, 2],
  });
  const fade = 1 - ramp(stage + p, 2.94, 3);
  const open = stage === 2 ? ramp(p, 0.02, 0.3) * fade : 0;
  const through = stage === 2 ? ramp(p, 0.26, 0.86) : 0;
  const cleared = ramp(through, 0.34, 0.6);
  const gateZ = 2;

  // Road and ground, drawn towards the horizon.
  for (let i = 0; i <= 26; i++) {
    const z = mix(-7, 30, (i / 26) ** 1.6);
    line(c, [cam.project([-18 * enter, 0, z]), cam.project([18 * enter, 0, z])], ink("edge", 0.34 * (1 - i / 30)));
  }
  for (let x = -17; x <= 17; x += 1.7) line(c, [cam.project([x, 0, -7]), cam.project([x, 0, 30 * enter])], ink("edge", 0.17));
  for (const x of [-1.5, 1.5]) {
    line(c, [cam.project([x, 0.01, gateZ]), cam.project([x, 0.01, 30 * enter])], ink("blue", 0.85), 2.5);
    line(c, [cam.project([x, 0.01, -7]), cam.project([x, 0.01, gateZ])], ink("teal", 0.85), 2.5);
  }

  const z = mix(stage === 0 ? mix(16, 5.2, ramp(p, 0, 0.7)) : 5.2, -4.4, through);
  const lorry = () => {
    c.save();
    c.globalAlpha = enter * fade * (1 - ramp(through, 0.9, 1));
    const colour = arrival(cleared);
    glow(c, cam.project([0, 1, z]), (h * 1.6) / Math.max(4, z + 10.5), cleared > 0.5 ? "teal" : "blue", 0.35);
    box(c, cam, [0, 1.2, z + 1.5], [1.5, 1.5, 2.8], { stroke: ink("night"), fill: colour, top: colour, width: 2, ribs: 8 });
    box(c, cam, [0, 0.95, z - 0.55], [1.42, 1.3, 0.9], { stroke: ink("foam"), fill: ink("shelf"), top: ink("line"), width: 1.8 });
    const pane: P3[] = [[-0.56, 0.95, z - 1.01], [0.56, 0.95, z - 1.01], [0.56, 1.45, z - 1.01], [-0.56, 1.45, z - 1.01]];
    face(c, pane.map(cam.project), ink("deep"), ink("mist"), 1.4);
    for (const x of [-0.48, 0.48]) {
      dot(c, cam.project([x, 0.55, z - 1.02]), h / 85 / Math.max(0.6, (z + 10.5) / 10), ink("foam"));
      dot(c, cam.project([x * 1.15, 0.16, z - 0.7]), h / 60 / Math.max(0.6, (z + 10.5) / 10), ink("edge"));
    }
    c.restore();
  };
  const gate = () => {
    const colour = arrival(cleared);
    for (const side of [-1, 1]) {
      // Each leaf swings on its own post.
      const angle = open * 1.45;
      const hinge = side * 1.95;
      const at = (k: number, y: number): P2 => cam.project([hinge - side * Math.cos(angle) * 1.92 * k, y, gateZ + Math.sin(angle) * 1.92 * k]);
      face(c, [at(0, 0.12), at(1, 0.12), at(1, 2.1), at(0, 2.1)], ink("deep", 0.72 * enter), colour, 2.4);
      for (let i = 1; i < 7; i++) line(c, [at(i / 7, 0.12), at(i / 7, 2.1)], colour, 1);
      line(c, [at(0, 0.12), at(1, 2.1)], colour, 1.4);
      box(c, cam, [side * 2.2, 1.5 * enter, gateZ], [0.44, 3 * enter, 0.44], { stroke: colour, fill: ink("shelf"), top: ink("line"), width: 2.2 });
    }
    box(c, cam, [0, 3.18 * enter, gateZ], [5.5, 0.44, 0.6], { stroke: colour, fill: ink("shelf"), top: ink("line"), width: 2.2 });
    const lamp = cam.project([0, 3.18 * enter, gateZ - 0.32]);
    glow(c, lamp, h * 0.06, open > 0.3 ? "teal" : "blue", 0.7);
    dot(c, lamp, Math.max(4, h * 0.009), open > 0.3 ? ink("teal") : ink("blue"));
  };
  if (z > gateZ - 0.8) {
    lorry();
    gate();
  } else {
    gate();
    lorry();
  }

  // Four papers, two on each side of the gate.
  papers.forEach((name, i) => {
    const side = i < 2 ? -1 : 1;
    const slot = i < 2 ? 1 - i : i - 2;
    const come = stage === 0 ? ramp(p, 0.08 + i * 0.13, 0.36 + i * 0.13) : 1;
    const checked = stage === 0 ? 0 : stage === 1 ? ramp(p, 0.12 + i * 0.18, 0.2 + i * 0.18) : 1;
    if (!come) return;
    const x = (wide ? side * (3.95 + slot * 2.05) : (i - 1.5) * 1.42) * (2 - come);
    const y = (wide ? 1.35 : 4) + 0.06 * Math.sin(t * 0.9 + i * 1.4);
    const [pw, ph] = wide ? [0.78, 1.06] : [0.54, 0.7];
    const [cz, turn] = [wide ? 0.4 : 1.4, -side * 0.16];
    const at = (a: number, b: number): P2 => cam.project([x + a * pw, y + (b + 1) * ph, cz + a * turn]);
    c.save();
    c.globalAlpha = come * enter * fade;
    face(c, [at(-1, -1), at(1, -1), at(1, 1), at(-1, 1)], ink(checked ? "line" : "shelf", 0.94), ink(checked ? "foam" : "edge"), 1.8);
    for (let l = 0; l < 6; l++) line(c, [at(-0.68, 0.66 - l * 0.22), at([0.1, 0.68, 0.5, 0.68, 0.3, 0.55][l], 0.66 - l * 0.22)], ink("mist", l ? 0.55 : 1), l ? 1.6 : 3);
    if (stage === 1) {
      const scan = clamp((p - 0.06 - i * 0.18) / 0.14);
      if (scan > 0 && scan < 1) line(c, [at(-1.08, 1 - scan * 2), at(1.08, 1 - scan * 2)], ink("blue"), 3.5);
    }
    if (checked) {
      const q = at(0.72, -0.78);
      const r = clamp(h * 0.022, 9, 17) * checked;
      dot(c, q, r, ink("teal"));
      line(c, [[q[0] - r * 0.42, q[1] + r * 0.02], [q[0] - r * 0.1, q[1] + r * 0.34], [q[0] + r * 0.45, q[1] - r * 0.32]], ink("night"), Math.max(2, r * 0.17));
    }
    c.restore();
    if (wide) label(f, name, [at(0, -1)[0], at(0, -1)[1] + 22], { alpha: come * enter * fade });
  });
};
