import { TAU, camera, clamp, glow, ink, line, mix, type Draw, type P2, type P3 } from "./draw";

/** A wire model is a list of lines. `bold` lines carry the outline. */
type Wire = { pts: P3[]; bold?: boolean };

const ring = (r: number, y: number, z = r, n = 56): P3[] => Array.from({ length: n + 1 }, (_, i) => [Math.cos((i / n) * TAU) * r, y, Math.sin((i / n) * TAU) * z]);
/** Turns a profile of [radius, height] points around the upright axis. */
function lathe(profile: P2[], ribs: number, bold: number[] = []): Wire[] {
  const rings = profile.map(([r, y], i) => ({ pts: ring(r, y), bold: bold.includes(i) }));
  const sides = Array.from({ length: ribs }, (_, i) => ({ pts: profile.map(([r, y]): P3 => [Math.cos((i / ribs) * TAU) * r, y, Math.sin((i / ribs) * TAU) * r]) }));
  return [...rings, ...sides];
}
function block([x, y, z]: P3, [sx, sy, sz]: P3, bold = true): Wire[] {
  const at = (a: number, b: number, d: number): P3 => [x + (a * sx) / 2, y + (b * sy) / 2, z + (d * sz) / 2];
  return [
    { pts: [at(-1, -1, -1), at(1, -1, -1), at(1, -1, 1), at(-1, -1, 1), at(-1, -1, -1)], bold },
    { pts: [at(-1, 1, -1), at(1, 1, -1), at(1, 1, 1), at(-1, 1, 1), at(-1, 1, -1)], bold },
    ...[[-1, -1], [1, -1], [1, 1], [-1, 1]].map(([a, d]) => ({ pts: [at(a, -1, d), at(a, 1, d)], bold })),
  ];
}
/** Stands a lathe on its side, facing the viewer. */
const facing = (wires: Wire[]): Wire[] => wires.map((o) => ({ ...o, pts: o.pts.map(([x, y, z]): P3 => [x, z, -y]) }));
const moved = (wires: Wire[], [dx, dy, dz]: P3): Wire[] => wires.map((o) => ({ ...o, pts: o.pts.map(([x, y, z]): P3 => [x + dx, y + dy, z + dz]) }));
/** Rounded rectangle lying flat. */
function tray(w: number, d: number, r: number, y: number): P3[] {
  const corners: P2[] = [[w - r, d - r], [-(w - r), d - r], [-(w - r), -(d - r)], [w - r, -(d - r)]];
  const pts = corners.flatMap(([x, z], q) => Array.from({ length: 9 }, (_, i): P3 => [x + Math.cos(((q + i / 8) * TAU) / 4) * r, y, z + Math.sin(((q + i / 8) * TAU) / 4) * r]));
  return [...pts, pts[0]];
}
/** A piece of clothing: half an outline, mirrored, with a little depth. */
function garment(half: P2[], seams: P2[][]): Wire[] {
  const outline = [...half.map(([x, y]): P2 => [x * 1.3, y]), ...half.map(([x, y]): P2 => [-x * 1.3, y]).reverse()];
  const puff = (k: number) => outline.map(([x, y]): P3 => [x * (1 - Math.abs(k) * 0.06), y, k * 0.26]);
  const close = (pts: P3[]) => [...pts, pts[0]];
  return [
    ...[-1, -0.5, 0, 0.5, 1].map((k) => ({ pts: close(puff(k)), bold: Math.abs(k) === 1 })),
    ...seams.flatMap((s) => [1, -1].map((m) => ({ pts: s.map(([x, y]): P3 => [x * m * 1.3, y, -0.28]) }))),
  ];
}

const speaker = facing([
  ...lathe([[1.35, 0], [1.35, 0.14], [1.16, 0.16], [1.02, 0.05], [0.72, -0.26], [0.42, -0.5]], 28, [1, 2]),
  ...lathe([[0.42, -0.3], [0.36, -0.14], [0.22, -0.05], [0.02, -0.02]], 14, [0]),
  ...lathe([[0.62, -0.62], [0.62, -1], [0.02, -1]], 20, [0, 1]),
  ...lathe([[0.88, -0.18], [0.62, -0.62]], 8),
  ...[0, 1, 2, 3].map((i) => ({ pts: ring(0.09, 0.15).map(([x, y, z]): P3 => [x + Math.cos((i + 0.5) * (TAU / 4)) * 1.26, y, z + Math.sin((i + 0.5) * (TAU / 4)) * 1.26]), bold: true })),
]);
const cameraWires: Wire[] = [
  ...moved(lathe(Array.from({ length: 13 }, (_, i): P2 => [Math.max(0.02, Math.cos(((i - 6) / 12) * Math.PI) * 0.92), Math.sin(((i - 6) / 12) * Math.PI) * 0.92]), 20, [6]), [0, 0.35, 0]),
  ...moved(facing([...lathe([[0.42, 0.84], [0.42, 0.98], [0.3, 1], [0.18, 0.93], [0.02, 0.92]], 18, [0, 1, 3])]), [0, 0.42, 0]),
  ...lathe([[0.5, -0.45], [0.62, -0.62], [0.95, -0.95], [1, -1.15], [0.02, -1.15]], 24, [2, 3]),
  { pts: [[0.86, 0.5, 0], [1.12, 0.6, 0], [1.12, 1.75, 0]], bold: true },
  { pts: [[-0.86, 0.5, 0], [-1.12, 0.6, 0], [-1.12, 1.75, 0]], bold: true },
];
const lunchBox: Wire[] = [
  ...[-0.5, -0.32, -0.14, 0.04].map((y, i) => ({ pts: tray(1.45 + i * 0.05, 1 + i * 0.05, 0.3, y), bold: i === 0 || i === 3 })),
  ...tray(1.6, 1.15, 0.3, 0.04).filter((_, i) => i % 4 === 0).map((q) => ({ pts: [q, [q[0] * 0.906, -0.5, q[2] * 0.87] as P3] })),
  { pts: [[0.25, 0, -1.1], [0.25, 0, 1.1], [0.25, -0.46, 1], [0.25, -0.46, -1], [0.25, 0, -1.1]], bold: true },
  { pts: [[0.25, 0, 0.1], [1.55, 0, 0.1], [1.45, -0.46, 0.1], [0.25, -0.46, 0.1]], bold: true },
  ...[0.95, 1.08].map((y) => ({ pts: tray(1.62, 1.17, 0.3, y), bold: true })),
  ...[0.75, 0.5, 0.25].map((k) => ({ pts: tray(1.62 * k, 1.17 * k, 0.3 * k, 1.1) })),
];
const cup: Wire[] = [
  ...lathe(Array.from({ length: 12 }, (_, i): P2 => [mix(0.62, 0.95, i / 11), mix(-1.45, 0.75, i / 11)]), 30, [0, 11]),
  ...lathe([[0.99, 0.75], [1.04, 0.84], [0.99, 0.92]], 30, [1]),
  ...lathe([[1.05, 1.2], [1.05, 1.32], [0.92, 1.44], [0.3, 1.46], [0.02, 1.46]], 30, [0, 2]),
  { pts: ring(0.16, 1.47).map(([x, y, z]): P3 => [x, y, z - 0.55]), bold: true },
];
const dungarees = garment(
  [[0, 0.95], [0.4, 0.95], [0.46, 1.55], [0.6, 1.5], [0.58, 0.75], [0.8, 0.25], [0.9, -0.3], [0.88, -1.5], [0.24, -1.5], [0.12, -0.62], [0, -0.52]],
  [[[0, 0.25], [0.8, 0.25]], [[0, 0.12], [0.82, 0.12]], [[0.12, 0.82], [0.3, 0.82], [0.3, 0.45], [0, 0.45]], [[0.26, -1.32], [0.88, -1.32]], [[0.5, 0.1], [0.56, -0.25], [0.88, -0.3]], [[0, 0.12], [0, -0.52]]],
);
const romper = garment(
  [[0, 1.28], [0.24, 1.38], [0.5, 1.45], [1.3, 0.95], [1.12, 0.52], [0.76, 0.72], [0.8, -0.3], [0.86, -0.75], [0.8, -1.25], [0.32, -1.25], [0.14, -0.85], [0, -0.78]],
  [[[0, 1.18], [0.26, 1.28]], [[1.22, 1.0], [1.05, 0.58]], [[0.34, -1.1], [0.82, -1.1]], [[0, 1.18], [0, -0.78]], [[0.06, 0.9], [0.1, 0.94]], [[0.06, 0.45], [0.1, 0.49]], [[0.06, 0], [0.1, 0.04]]],
);
const boards = Array.from({ length: 6 }, (_, i) => [
  ...block([(i - 2.5) * 0.09, -0.85 + i * 0.32, (i % 2 ? 1 : -1) * 0.07], [3, 0.14, 1.9]),
  ...[-0.9, -0.3, 0.3, 0.9].map((x) => ({ pts: [[(i - 2.5) * 0.09 + x, -0.78 + i * 0.32, -0.95 + (i % 2 ? 1 : -1) * 0.07], [(i - 2.5) * 0.09 + x, -0.78 + i * 0.32, 0.95 + (i % 2 ? 1 : -1) * 0.07]] as P3[] })),
]).flat();
/** Lies on its side, like the roller in a mill. */
const roller: Wire[] = [
  ...lathe([[0.78, -1.45], [0.82, -1.35], [0.82, 1.35], [0.78, 1.45]], 64, [0, 3]),
  ...lathe([[0.5, -1.46], [0.24, -1.5], [0.24, -1.95], [0.02, -1.95]], 16, [0, 2]),
  ...lathe([[0.5, 1.46], [0.24, 1.5], [0.24, 1.95], [0.02, 1.95]], 16, [0, 2]),
].map((o) => ({ ...o, pts: o.pts.map(([x, y, z]): P3 => [y, x, z]) }));
const flower = (x: number, z: number, top: number, lean: number): Wire[] => [
  { pts: Array.from({ length: 9 }, (_, i): P3 => [x + lean * (i / 8) ** 2, mix(-0.15, top, i / 8), z]), bold: true },
  ...Array.from({ length: 7 }, (_, i) => ({
    pts: Array.from({ length: 13 }, (_, j): P3 => {
      const [a, k] = [(i / 7) * TAU, (j / 12) * TAU];
      const r = 0.27 * (1 - Math.cos(k)) * 0.5 * 2;
      const side = Math.sin(k) * 0.12;
      return [x + lean + Math.cos(a) * r - Math.sin(a) * side, top + r * 0.4, z + Math.sin(a) * r + Math.cos(a) * side];
    }),
  })),
];
const foam: Wire[] = [
  ...block([0, -0.7, 0], [2.5, 1.05, 1.3]),
  ...Array.from({ length: 11 }, (_, i) => ({ pts: [[-1.25, -1.2 + i * 0.1, -0.65], [1.25, -1.2 + i * 0.1, -0.65], [1.25, -1.2 + i * 0.1, 0.65]] as P3[] })),
  ...flower(-0.75, 0.1, 1.05, -0.3),
  ...flower(0, -0.15, 1.45, 0.05),
  ...flower(0.75, 0.15, 0.95, 0.35),
];

/** Same order as `products` in src/content/products.ts. */
const wires: Wire[][] = [speaker, cameraWires, lunchBox, cup, dungarees, romper, boards, roller, foam];

/** Products: the chosen product as a turning wire model. */
export const drawProduct: Draw = (f) => {
  const { ctx: c, w, h, t, stage, enter } = f;
  const size = Math.min(w * 0.95, h * 1.02);
  // Clothes are flat, so they turn less and stay recognisable.
  const flat = stage === 4 || stage === 5;
  const turn = (Math.sin(t * 0.42) * 0.75 + 0.35 + f.tilt.x * 0.5) * (flat ? 0.45 : 1);
  const cam = camera({ cx: w * 0.5, cy: h * 0.5, scale: size * 1.72, eye: [0, 2.5 - f.tilt.y, -8], target: [0, 0, 0] });
  const [cos, sin] = [Math.cos(turn), Math.sin(turn)];
  const spin = ([x, y, z]: P3): P3 => [x * cos - z * sin, y, x * sin + z * cos];

  glow(c, [w * 0.5, h * 0.5], size * 0.55, "blue", 0.2);
  for (let i = 1; i <= 5; i++) {
    const pts = ring(1.1 + i * 0.5, -1.75).map((q) => cam.project(q));
    line(c, pts.slice(0, Math.ceil(pts.length * enter)), ink("edge", 0.42 - i * 0.065));
  }
  for (const { pts, bold } of wires[stage] ?? []) {
    const shown = pts.slice(0, Math.max(2, Math.ceil(pts.length * enter)));
    const turned = shown.map(spin);
    // Nearer lines are brighter, which gives the model its depth.
    const depth = turned.reduce((a, q) => a + q[2], 0) / turned.length;
    const near = clamp(0.62 - depth * 0.26, 0.2, 1);
    line(c, turned.map(cam.project), bold ? ink("foam", 0.35 + near * 0.65) : ink("blue", near * 0.8), bold ? 2.2 : 1.1);
  }
};
