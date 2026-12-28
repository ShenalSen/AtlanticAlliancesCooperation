import { box, camera, clamp, face, glow, ink, label, line, mix, ramp, rings, type Draw, type P2, type P3 } from "./draw";

const homes: { at: [number, number]; path: [number, number][] }[] = [
  { at: [6.3, 4.6], path: [[3, 1.2], [3, 4], [5.4, 4]] },
  { at: [7.4, 0.9], path: [[3, 1.2], [6.5, 1.2]] },
  { at: [5.6, -2.9], path: [[3, 1.2], [3, -2.4], [4.7, -2.4]] },
];
function along(path: [number, number][], k: number) {
  const parts = path.slice(1).map((q, i) => Math.hypot(q[0] - path[i][0], q[1] - path[i][1]));
  let left = parts.reduce((a, b) => a + b, 0) * clamp(k);
  const done = [path[0]];
  for (let i = 0; i < parts.length; i++) {
    const [a, b] = [path[i], path[i + 1]];
    const m = Math.min(1, left / parts[i]);
    const at: [number, number] = [mix(a[0], b[0], m), mix(a[1], b[1], m)];
    done.push(at);
    if (m < 1 || i === parts.length - 1) return { at, done, flat: Math.abs(b[0] - a[0]) > Math.abs(b[1] - a[1]) };
    left -= parts[i];
  }
  return { at: path[0], done, flat: true };
}

/** Storage and delivery: cartons fill the shelves, a lorry takes them along the road, then they split up to three doors. */
export const drawDispatch: Draw = (f) => {
  const { ctx: c, w, h, t, stage, p, enter } = f;
  const cam = camera({ cx: w * 0.485, cy: h * 0.53, scale: Math.min(w * 0.82, h * 1.02), eye: [-5.6 + f.tilt.x * 0.8, 9.4 - f.tilt.y * 0.5, -10.5], target: [1.1, 0.2, 0.9] });
  const fade = 1 - ramp(stage + p, 2.94, 3);
  const flat = ([x, z]: [number, number]): P2 => cam.project([x, 0.01, z]);

  for (let i = -14; i <= 18; i++) {
    line(c, [cam.project([i, 0, -10]), cam.project([i, 0, mix(-10, 16, enter)])], ink("edge", 0.2));
    line(c, [cam.project([-14, 0, i]), cam.project([mix(-14, 18, enter), 0, i])], ink("edge", 0.2));
  }
  // Roads.
  const trunk: [number, number][] = [[-0.6, 1.2], [3, 1.2]];
  [trunk, ...homes.map((o) => o.path)].forEach((path) => line(c, path.map(flat), ink("line", enter), 13));
  const driven = stage === 0 ? 0 : stage === 1 ? ramp(p, 0.12, 0.85) : 1;
  const spread = stage === 2 ? ramp(p, 0.05, 0.66) : 0;
  if (driven) line(c, along(trunk, driven).done.map(flat), ink("teal", fade), 4);
  if (spread) homes.forEach((o) => line(c, along(o.path, spread).done.map(flat), ink("teal", fade), 4));

  const parts: { z: number; draw: () => void }[] = [];
  const add = (at: P3, draw: () => void) => parts.push({ z: cam.depth(at), draw });

  // Warehouse: racks inside, then a see-through shell.
  const filled = stage === 0 ? ramp(p, 0.08, 0.92) * 36 : 36 - driven * 3;
  for (let row = 0; row < 3; row++) {
    for (let i = 0; i < 6; i++) {
      for (let level = 0; level < 2; level++) {
        const n = row * 12 + i * 2 + level;
        const at: P3 = [-5.6 + i * 0.78, 0.42 + level * 0.78, -0.7 + row * 1.7];
        if (n < filled) add(at, () => box(c, cam, at, [0.6, 0.6, 0.66], { stroke: ink("night"), fill: ink(n >= 33 ? "teal" : "line"), top: ink(n >= 33 ? "teal" : "edge"), width: 1.2 }));
      }
    }
  }
  // Cartons arriving on a belt.
  add([-8.5, 0, 1], () => {
    line(c, [cam.project([-12, 0.3, 1.2]), cam.project([-6.4, 0.3, 1.2])], ink("mist", 0.8 * enter), 6);
    if (stage !== 0) return;
    for (let i = 0; i < 4; i++) {
      const k = (t * 0.22 + i / 4) % 1;
      box(c, cam, [mix(-12, -6.3, k), 0.62, 1.2], [0.6, 0.6, 0.66], { stroke: ink("night"), fill: ink("teal", enter), top: ink("teal", enter) });
    }
  });

  const van = ([x, z]: [number, number], long: boolean, size: number) =>
    add([x, 0.3, z], () => {
      glow(c, cam.project([x, 0.3, z]), h * 0.09, "teal", 0.5 * fade);
      c.save();
      c.globalAlpha = fade;
      box(c, cam, [x, 0.34 * size, z], long ? [1.05 * size, 0.56 * size, 0.56 * size] : [0.56 * size, 0.56 * size, 1.05 * size], { stroke: ink("night"), fill: ink("teal"), top: ink("teal"), width: 1.8, ribs: 5 });
      c.restore();
    });
  if (stage === 1) van(along(trunk, driven).at, true, 1.35);
  if (stage === 2 && spread < 1) homes.forEach((o) => {
    const v = along(o.path, spread);
    van(v.at, v.flat, 0.95);
  });

  homes.forEach((o, i) => {
    const [x, z] = o.at;
    const lit = stage === 2 ? ramp(p, 0.6 + i * 0.05, 0.74 + i * 0.05) * fade : 0;
    add([x, 0, z], () => {
      const stroke = lit > 0.5 ? ink("teal") : ink("edge");
      if (lit) {
        glow(c, cam.project([x, 0.6, z]), h * 0.17, "teal", 0.5 * lit);
        rings(c, cam.project([x, 0, z]), h * 0.17, 0.6, t + i, lit);
      }
      const [sx, sy, sz] = [1.25, 0.95 * enter, 1.1];
      box(c, cam, [x, sy / 2, z], [sx, sy, sz], { stroke, fill: ink(lit > 0.5 ? "line" : "deep"), width: 1.8 });
      const top = sy + 0.55 * enter;
      const corner = (a: number, d: number): P3 => [x + (a * sx) / 2, sy, z + (d * sz) / 2];
      const ridge = (d: number): P3 => [x, top, z + (d * sz) / 2];
      face(c, [corner(1, -1), ridge(-1), ridge(1), corner(1, 1)].map(cam.project), ink("shelf"), stroke, 1.8);
      face(c, [corner(-1, -1), ridge(-1), ridge(1), corner(-1, 1)].map(cam.project), ink("line"), stroke, 1.8);
      face(c, [corner(-1, -1), ridge(-1), corner(1, -1)].map(cam.project), ink(lit > 0.5 ? "line" : "deep"), stroke, 1.8);
      const door: P3[] = [[x - 0.17, 0, z - sz / 2], [x + 0.17, 0, z - sz / 2], [x + 0.17, 0.55, z - sz / 2], [x - 0.17, 0.55, z - sz / 2]];
      face(c, door.map(cam.project), lit > 0.5 ? ink("teal") : ink("edge", 0.6));
    });
  });
  parts.sort((a, b) => b.z - a.z).forEach((o) => o.draw());

  // Shell of the warehouse, drawn last because it is only an outline.
  const [x0, x1, z0, z1, top] = [-6.2, -0.9, -1.4, 3.4, 2.1 * enter];
  const shell = ink("teal", 0.85);
  const edge = (a: P3, b: P3, width = 2) => line(c, [cam.project(a), cam.project(b)], shell, width);
  for (const y of [0, top]) for (const [a, b] of [[[x0, z0], [x1, z0]], [[x1, z0], [x1, z1]], [[x1, z1], [x0, z1]], [[x0, z1], [x0, z0]]]) edge([a[0], y, a[1]], [b[0], y, b[1]], y ? 2.4 : 1.4);
  for (const [x, z] of [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]) edge([x, 0, z], [x, top, z]);
  const mid = (z0 + z1) / 2;
  edge([x0, top + 0.9 * enter, mid], [x1, top + 0.9 * enter, mid], 2.4);
  for (const x of [x0, x1]) for (const z of [z0, z1]) edge([x, top, z], [x, top + 0.9 * enter, mid], 2.4);
  if (w > 560) {
    const q = cam.project([(x0 + x1) / 2, top + 1, mid]);
    label(f, "Storage", [q[0], q[1] - 18], { alpha: enter });
  }
};
