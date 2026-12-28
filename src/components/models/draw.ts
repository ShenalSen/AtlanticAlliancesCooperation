/** Shared helpers for the canvas drawings. Blue is the journey overseas, teal is Sri Lanka. */

export type Frame = {
  ctx: CanvasRenderingContext2D;
  w: number;
  h: number;
  /** Seconds, for ambient movement. */
  t: number;
  /** Which stage is playing, and how far through it is (0 to 1). */
  stage: number;
  p: number;
  /** Scroll position for drawings that follow the page (0 to 1). */
  value: number;
  /** Lines draw in when the drawing first appears (0 to 1). */
  enter: number;
  /** Pointer position, -1 to 1 from the centre. */
  tilt: { x: number; y: number };
  font: string;
};
export type Draw = (f: Frame) => void;
export type P2 = [number, number];
export type P3 = [number, number, number];
type Ctx = CanvasRenderingContext2D;

export const TAU = Math.PI * 2;

/** The colours of globals.css as numbers, because canvas cannot read CSS variables cheaply. */
const rgb = {
  night: "7 17 31",
  deep: "13 27 46",
  shelf: "21 40 63",
  line: "37 64 95",
  edge: "95 120 150",
  foam: "234 241 248",
  mist: "169 186 205",
  blue: "0 174 255",
  teal: "32 176 178",
} as const;
export type Tone = keyof typeof rgb;
export const ink = (tone: Tone, alpha = 1) => `rgb(${rgb[tone]} / ${alpha})`;
/** Blue turning into teal, for goods arriving in Sri Lanka. */
export const arrival = (k: number, alpha = 1) => {
  const [a, b] = [rgb.blue, rgb.teal].map((c) => c.split(" ").map(Number));
  return `rgb(${a.map((v, i) => Math.round(mix(v, b[i], k))).join(" ")} / ${alpha})`;
};

export const clamp = (v: number, a = 0, b = 1) => Math.min(b, Math.max(a, v));
export const mix = (a: number, b: number, k: number) => a + (b - a) * k;
/** Eased 0 to 1 while v moves from a to b. */
export const ramp = (v: number, a: number, b: number) => {
  const k = clamp((v - a) / (b - a));
  return k * k * (3 - 2 * k);
};

function trace(c: Ctx, pts: P2[], close: boolean) {
  c.beginPath();
  pts.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  if (close) c.closePath();
}
export function line(c: Ctx, pts: P2[], color: string, width = 1, close = false) {
  if (pts.length < 2) return;
  trace(c, pts, close);
  c.strokeStyle = color;
  c.lineWidth = width;
  c.stroke();
}
export function face(c: Ctx, pts: P2[], fill: string, stroke?: string, width = 1) {
  trace(c, pts, true);
  c.fillStyle = fill;
  c.fill();
  if (!stroke) return;
  c.strokeStyle = stroke;
  c.lineWidth = width;
  c.stroke();
}
export function dot(c: Ctx, [x, y]: P2, r: number, color: string) {
  c.beginPath();
  c.arc(x, y, r, 0, TAU);
  c.fillStyle = color;
  c.fill();
}
export function glow(c: Ctx, [x, y]: P2, r: number, tone: Tone, alpha: number) {
  const g = c.createRadialGradient(x, y, 0, x, y, r);
  g.addColorStop(0, ink(tone, alpha));
  g.addColorStop(1, ink(tone, 0));
  c.fillStyle = g;
  c.fillRect(x - r, y - r, r * 2, r * 2);
}
export function rings(c: Ctx, [x, y]: P2, r: number, squash: number, t: number, alpha: number) {
  for (let i = 0; i < 3; i++) {
    const k = (t * 0.32 + i / 3) % 1;
    c.beginPath();
    c.ellipse(x, y, r * k, r * k * squash, 0, 0, TAU);
    c.strokeStyle = ink("teal", (1 - k) * alpha);
    c.lineWidth = 2;
    c.stroke();
  }
}
export function label(f: Frame, text: string, [x, y]: P2, o: { align?: CanvasTextAlign; alpha?: number; tone?: Tone; back?: Tone } = {}) {
  const { ctx: c } = f;
  const alpha = o.alpha ?? 1;
  if (alpha < 0.02) return;
  c.save();
  c.globalAlpha = alpha;
  c.font = `600 ${clamp(Math.min(f.w, f.h) * 0.024, 14, 19)}px ${f.font}`;
  c.textAlign = o.align ?? "center";
  c.textBaseline = "middle";
  c.lineJoin = "round";
  c.strokeStyle = ink(o.back ?? "night", 0.9);
  c.lineWidth = 6;
  c.strokeText(text, x, y);
  c.fillStyle = ink(o.tone ?? "foam");
  c.fillText(text, x, y);
  c.restore();
}

/** Perspective camera: x to the right, y up, z away from the viewer. */
export function camera({ cx, cy, scale, eye, target }: { cx: number; cy: number; scale: number; eye: P3; target: P3 }) {
  const unit = ([x, y, z]: P3): P3 => {
    const l = Math.hypot(x, y, z);
    return [x / l, y / l, z / l];
  };
  const cross = (a: P3, b: P3): P3 => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
  const forward = unit([target[0] - eye[0], target[1] - eye[1], target[2] - eye[2]]);
  const right = unit(cross([0, 1, 0], forward));
  const up = cross(forward, right);
  const along = (p: P3, axis: P3) => (p[0] - eye[0]) * axis[0] + (p[1] - eye[1]) * axis[1] + (p[2] - eye[2]) * axis[2];
  /** Distance in front of the viewer. */
  const depth = (p: P3) => along(p, forward);
  const project = (p: P3): P2 => {
    const k = scale / Math.max(depth(p), 0.2);
    return [cx + along(p, right) * k, cy - along(p, up) * k];
  };
  return { project, depth };
}
export type Camera = ReturnType<typeof camera>;

/** Box with drawn edges. A fill hides what is behind it; no fill leaves it see-through. */
export function box(c: Ctx, cam: Camera, [x, y, z]: P3, [sx, sy, sz]: P3, o: { stroke: string; fill?: string; top?: string; width?: number; ribs?: number }) {
  const at = (a: number, b: number, d: number): P3 => [x + (a * sx) / 2, y + (b * sy) / 2, z + (d * sz) / 2];
  const quads: P3[][] = [
    [at(-1, -1, -1), at(1, -1, -1), at(1, 1, -1), at(-1, 1, -1)],
    [at(1, -1, -1), at(1, -1, 1), at(1, 1, 1), at(1, 1, -1)],
    [at(1, -1, 1), at(-1, -1, 1), at(-1, 1, 1), at(1, 1, 1)],
    [at(-1, -1, 1), at(-1, -1, -1), at(-1, 1, -1), at(-1, 1, 1)],
    [at(-1, 1, -1), at(1, 1, -1), at(1, 1, 1), at(-1, 1, 1)],
  ];
  quads.forEach((q, qi) => {
    const s = q.map(cam.project);
    if (o.fill) {
      let area = 0;
      s.forEach(([ax, ay], i) => {
        const [bx, by] = s[(i + 1) % 4];
        area += ax * by - bx * ay;
      });
      if (area > 0) return; // facing away
      face(c, s, qi === 4 ? (o.top ?? o.fill) : o.fill, o.stroke, o.width ?? 1);
    } else line(c, s, o.stroke, o.width ?? 1, true);
    if (o.ribs && qi < 4) {
      const n = qi % 2 ? Math.max(2, Math.round(o.ribs / 2.4)) : o.ribs;
      for (let i = 1; i < n; i++) {
        const edge = (a: P3, b: P3): P2 => cam.project([mix(a[0], b[0], i / n), mix(a[1], b[1], i / n), mix(a[2], b[2], i / n)]);
        line(c, [edge(q[0], q[1]), edge(q[3], q[2])], o.stroke, (o.width ?? 1) * 0.5);
      }
    }
  });
}
