import { arrival, box, camera, clamp, dot, face, glow, ink, line, mix, ramp, rings, type Camera, type Draw, type Frame, type P2, type P3 } from "./draw";

/** Where each stage stands along the road. */
const GAP = 9;
const CUSTOMS = GAP * 2;
const [SHORE_A, SHORE_B] = [3.4, 14.6];

/** Scroll position to place on the road: rest at each stage, then travel to the next. */
export const journeyStage = (value: number) => {
  const s = clamp(value) * 4.999;
  const i = Math.min(4, Math.floor(s));
  return i === 4 ? 4 : i + ramp(s - i, 0.42, 1);
};

function tick(c: CanvasRenderingContext2D, [x, y]: P2, r: number, k: number) {
  if (k <= 0) return;
  dot(c, [x, y], r * k, ink("teal"));
  line(c, [[x - r * 0.42 * k, y + r * 0.02], [x - r * 0.1 * k, y + r * 0.34 * k], [x + r * 0.45 * k, y - r * 0.32 * k]], ink("night"), Math.max(2, r * 0.17));
}

function ground(f: Frame, cam: Camera, x: number) {
  const { ctx: c, t, enter } = f;
  const [from, to] = [x - 17, x + 17];
  const near = (v: number) => clamp(1.15 - Math.abs(v - x) / 17);
  const span = (a: number, b: number, z: number, alpha: number) => {
    if (b > a) line(c, [cam.project([a, 0, z]), cam.project([b, 0, z])], ink("edge", alpha));
  };
  for (let z = -5; z <= 14; z += 1) {
    const alpha = 0.3 * enter * (1 - Math.max(0, z) / 16);
    span(from, Math.min(to, SHORE_A), z, alpha);
    span(Math.max(from, SHORE_B), to, z, alpha);
  }
  for (let gx = Math.ceil(from); gx <= to; gx++) {
    if (gx > SHORE_A && gx < SHORE_B) continue;
    line(c, [cam.project([gx, 0, -5]), cam.project([gx, 0, 14])], ink("edge", 0.24 * near(gx) * enter));
  }
  if (x < SHORE_B + 14) {
    for (let i = 0; i < 44; i++) {
      const z = mix(-5, 14, i / 43);
      const pts: P2[] = [];
      for (let j = 0; j <= 60; j++) {
        const wx = mix(SHORE_A, SHORE_B, j / 60);
        const calm = Math.min(1, (wx - SHORE_A) * 1.4, (SHORE_B - wx) * 1.4);
        pts.push(cam.project([wx, -0.12 + calm * (0.07 * Math.sin(wx * 2.6 + z * 1.1 + t * 1.1) + 0.05 * Math.sin(wx * 1.3 - z * 2.1 - t * 0.8)), z]));
      }
      line(c, pts, ink("blue", 0.42 * enter * (1 - Math.max(0, z) / 17)));
    }
    for (const edge of [SHORE_A, SHORE_B]) line(c, [cam.project([edge, 0, -5]), cam.project([edge, 0, 14])], ink("mist", 0.55 * near(edge)), 2);
  }
}

function truck(c: CanvasRenderingContext2D, cam: Camera, x: number, alpha: number) {
  if (alpha < 0.02) return;
  c.save();
  c.globalAlpha = alpha;
  for (const z of [0.3, -0.3]) for (const dx of [-0.85, -0.55, 0.45, 1.15]) dot(c, cam.project([x + dx, 0.13, z]), 6, ink("mist"));
  box(c, cam, [x + 0.05, 0.28, 0], [2.3, 0.08, 0.6], { stroke: ink("mist"), fill: ink("shelf") });
  box(c, cam, [x + 1.2, 0.6, 0], [0.5, 0.66, 0.62], { stroke: ink("mist"), fill: ink("shelf"), top: ink("line"), width: 1.4 });
  c.restore();
}

function ship(f: Frame, cam: Camera, x: number, bob: number) {
  const { ctx: c } = f;
  const deck: P2[] = [[-3, -0.72], [1.9, -0.72], [3.1, 0], [1.9, 0.72], [-3, 0.72]];
  const at = ([dx, z]: P2, y: number): P3 => [x + dx * (y < 0.3 ? 0.94 : 1), y + bob, z * (y < 0.3 ? 0.86 : 1)];
  deck.forEach((p, i) => {
    const q = deck[(i + 1) % deck.length];
    const side = [at(p, -0.1), at(q, -0.1), at(q, 0.62), at(p, 0.62)].map(cam.project);
    let area = 0;
    side.forEach(([ax, ay], j) => {
      const [bx, by] = side[(j + 1) % 4];
      area += ax * by - bx * ay;
    });
    if (area < 0) face(c, side, ink("shelf"), ink("mist"), 1.5);
  });
  face(c, deck.map((p) => cam.project(at(p, 0.62))), ink("deep"), ink("mist"), 1.5);
}

/** Home: one shipment followed from supplier to door. The road and the container turn from blue to teal at customs. */
export const drawJourney: Draw = (f) => {
  const { ctx: c, w, h, t, enter } = f;
  const s = journeyStage(f.value);
  const x = s * GAP;
  const wide = w > 900;
  const cam = camera({
    cx: w * (wide ? 0.56 : 0.5),
    // On wide screens the text block takes about 300 pixels at the bottom and the menu 80 at the top; keep the road above it.
    cy: wide ? 80 + (h - 380) * 0.76 : h * 0.46,
    scale: wide ? Math.min(w * 0.68, (h - 380) * 1.95) : Math.max(w * 0.66, h * 0.86),
    eye: [x - 3.4 + f.tilt.x * 0.7, 5 - f.tilt.y * 0.4, -10],
    target: [x, 0.7, 0.6],
  });
  const seen = (at: number) => Math.abs(at - x) < 15;
  const home = ramp(x, CUSTOMS - 0.4, CUSTOMS + 0.8);
  ground(f, cam, x);

  // The road: travelled part bright, the rest faint.
  const road = (a: number, b: number, color: string, width: number) => {
    const [from, to] = [Math.max(a, x - 16), Math.min(b, x + 16)];
    if (to > from) line(c, [cam.project([from, 0.01, 0]), cam.project([to, 0.01, 0])], color, width);
  };
  road(0, GAP * 4, ink("edge", 0.8 * enter), 2);
  road(0, Math.min(x, CUSTOMS), ink("blue", enter), 4);
  road(CUSTOMS, x, ink("teal", enter), 4);

  // 1. Many suppliers; the one that fits is lit.
  if (seen(0)) {
    const mills: [number, number, number][] = [[-7.4, 6.5, 0.9], [-3.6, 7.4, 1.1], [1.4, 6.8, 0.8], [-6, 3.4, 1], [2.1, 3.8, 0.7], [-0.9, 2.3, 1.15]];
    mills.sort((a, b) => b[1] - a[1]).forEach(([mx, mz, size]) => {
      const mine = mz === 2.3;
      const stroke = mine ? ink("blue") : ink("edge", 0.9);
      const fill = ink(mine ? "line" : "deep");
      box(c, cam, [mx, 0.55 * size, mz], [2.7 * size, 1.1 * size, 1.5 * size], { stroke, fill, width: mine ? 2 : 1.2 });
      for (let i = 0; i < 3; i++) {
        const [a, b, top] = [mx + (i * 0.9 - 1.35) * size, mx + (i * 0.9 - 0.45) * size, 1.1 * size];
        const [zf, zb] = [mz - 0.75 * size, mz + 0.75 * size];
        const roof: P3[] = [[a, top, zf], [a, top + 0.45 * size, zf], [a, top + 0.45 * size, zb], [b, top, zb], [b, top, zf]];
        face(c, roof.map(cam.project), fill, stroke, mine ? 2 : 1.2);
        line(c, [cam.project([a, top + 0.45 * size, zf]), cam.project([b, top, zf])], stroke, mine ? 2 : 1.2);
      }
      for (let i = 0; i < 5; i++) dot(c, cam.project([mx + (i - 2) * 0.46 * size, 0.62 * size, mz - 0.76 * size]), mine ? 3.4 : 2, mine ? ink("foam") : ink("edge"));
    });
    glow(c, cam.project([-0.9, 1, 1.5]), w * 0.12, "blue", 0.16);
  }

  // 2. Sea and air.
  const bob = 0.045 * Math.sin(t * 1.3);
  const aboard = clamp(x, SHORE_A + 2.4, SHORE_B - 2.4);
  if (x < SHORE_B + 12) {
    for (const [z, speed, y] of [[4.6, 0.9, 3.3]] as const) {
      const px = SHORE_A - 3 + ((t * speed + 5) % 18);
      const fade = Math.min(1, (px - SHORE_A + 3) / 2, (SHORE_B + 4 - px) / 2);
      const part = (pts: P3[]) => face(c, pts.map(([a, b, d]) => cam.project([px + a, y + b, z + d])), ink("shelf", fade), ink("foam", fade), 1.4);
      line(c, [cam.project([px - 5, y - 0.25, z]), cam.project([px - 1, y, z])], ink("blue", 0.7 * fade), 2);
      part([[0.1, 0, 0.1], [-0.55, 0.05, 1.5], [-0.8, 0.05, 1.5], [-0.35, 0, 0.1]]);
      part([[1.15, 0.02, 0], [0.9, 0.16, 0], [-0.8, 0.16, 0], [-1.15, 0.6, 0], [-1.32, 0.6, 0], [-1.15, 0.05, 0], [0.8, -0.1, 0]]);
      part([[0.1, 0, -0.1], [-0.55, 0.05, -1.5], [-0.8, 0.05, -1.5], [-0.35, 0, -0.1]]);
    }
    ship(f, cam, aboard, bob);
    const cargo: P3[] = [];
    for (const dx of [-1.15, 0, 1.15]) for (const z of [0.36, -0.36]) for (const y of [0.86, 1.32]) if (!(dx === 0 && z === -0.36 && y === 1.32)) cargo.push([dx, y, z]);
    box(c, cam, [aboard - 2.4, 1.45 + bob, 0], [0.6, 1.7, 1.1], { stroke: ink("mist"), fill: ink("shelf"), top: ink("line"), width: 1.4 });
    for (let i = 0; i < 4; i++) dot(c, cam.project([aboard - 2.4 + (i - 1.5) * 0.13, 2.05 + bob, -0.56]), 2, ink("foam"));
    cargo.sort((a, b) => b[2] - a[2] || a[1] - b[1]).forEach(([dx, y, z]) => box(c, cam, [aboard + dx, y + bob, z], [1.08, 0.44, 0.62], { stroke: ink("edge"), fill: ink("shelf"), top: ink("line"), ribs: 8 }));
  }

  // 3. Customs: papers first, then the gate.
  const gate = (front: boolean) => {
    if (!seen(CUSTOMS)) return;
    const stroke = arrival(home);
    const z = front ? -1.15 : 1.15;
    box(c, cam, [CUSTOMS, 1.2, z], [0.34, 2.4, 0.34], { stroke, fill: ink("shelf"), top: ink("line"), width: 2 });
    if (!front) return;
    box(c, cam, [CUSTOMS, 2.55, 0], [0.5, 0.36, 3], { stroke, fill: ink("shelf"), top: ink("line"), width: 2 });
    const lift = ramp(x, CUSTOMS - 2.6, CUSTOMS - 1.1) * 1.35;
    line(c, [cam.project([CUSTOMS - 0.7, 0.85, -1.15]), cam.project([CUSTOMS - 0.7, 0.85 + Math.sin(lift) * 2.2, -1.15 + Math.cos(lift) * 2.2])], stroke, 5);
  };
  gate(false);
  if (seen(CUSTOMS)) {
    for (let i = 0; i < 3; i++) {
      const [px, pz] = [CUSTOMS - 4.4 + i * 1.5, 2.6];
      const k = ramp(x, CUSTOMS - 4.2 + i * 1, CUSTOMS - 3.2 + i * 1);
      const y = 0.75 + 0.05 * Math.sin(t + i);
      const sheet: P3[] = [[px - 0.5, y, pz], [px + 0.5, y, pz], [px + 0.5, y + 1.4, pz], [px - 0.5, y + 1.4, pz]];
      face(c, sheet.map(cam.project), ink(k > 0.5 ? "line" : "deep"), k > 0.5 ? ink("foam") : ink("edge"), 1.6);
      for (let l = 0; l < 4; l++) line(c, [cam.project([px - 0.32, y + 1.15 - l * 0.22, pz]), cam.project([px + (l % 2 ? 0.1 : 0.32), y + 1.15 - l * 0.22, pz])], ink("mist", 0.4 + k * 0.5), 2);
      tick(c, cam.project([px + 0.42, y + 0.12, pz]), clamp(h * 0.016, 9, 15), k);
    }
  }

  // 4. Storage: an open warehouse whose shelves fill up.
  if (seen(GAP * 3)) {
    const wx = GAP * 3;
    box(c, cam, [wx, 1.35, 3.6], [7.4, 2.7, 2.9], { stroke: ink("teal", 0.75), width: 1.6 });
    line(c, [[wx - 3.7, 2.7, 2.15], [wx, 3.5, 2.15], [wx + 3.7, 2.7, 2.15]].map((p) => cam.project(p as P3)), ink("teal", 0.75), 1.6);
    line(c, [[wx - 3.7, 2.7, 5.05], [wx, 3.5, 5.05], [wx + 3.7, 2.7, 5.05]].map((p) => cam.project(p as P3)), ink("teal", 0.4), 1.2);
    line(c, [cam.project([wx, 3.5, 2.15]), cam.project([wx, 3.5, 5.05])], ink("teal", 0.6), 1.4);
    const filled = ramp(x, wx - 5, wx) * 30;
    for (let level = 0; level < 3; level++) {
      for (let i = 0; i < 10; i++) {
        const mine = i === 6 && level === 1;
        if ((i * 7 + level * 11) % 30 > filled && !mine) continue;
        if (mine && filled < 29) continue;
        box(c, cam, [wx - 3.15 + i * 0.7, 0.36 + level * 0.82, 3.6], [0.54, 0.5, 0.7], { stroke: ink(mine ? "teal" : "edge"), fill: ink(mine ? "teal" : "shelf"), top: ink(mine ? "teal" : "line") });
      }
      line(c, [cam.project([wx - 3.5, 0.08 + level * 0.82, 3.2]), cam.project([wx + 3.5, 0.08 + level * 0.82, 3.2])], ink("mist", 0.8), 2);
    }
  }

  // 5. The street, with the customer's door lit.
  if (seen(GAP * 4)) {
    const hx = GAP * 4;
    const street: [number, number, number, number][] = [[-6.4, 6, 1.7, 1.6], [-3, 6.4, 2, 2.4], [0.6, 6.2, 1.8, 1.8], [4.2, 6.6, 2.2, 2.8], [7.4, 6, 1.7, 1.5], [-5, 2.6, 1.9, 1.3], [-2.4, 2.5, 1.6, 1.8], [3, 2.6, 1.8, 1.5], [5.6, 2.5, 1.9, 2], [0.3, 2.3, 2.1, 1.5]];
    c.save();
    // Built up only after the warehouse, which it would otherwise hide.
    c.globalAlpha = ramp(x, GAP * 3 + 1.5, GAP * 3 + 4.5);
    street.sort((a, b) => b[1] - a[1]).forEach(([dx, z, size, tall]) => {
      const mine = dx === 0.3;
      box(c, cam, [hx + dx, tall / 2, z], [size, tall, 1.5], { stroke: mine ? ink("teal") : ink("edge", 0.9), fill: ink(mine ? "line" : "deep"), width: mine ? 2.2 : 1.2 });
      const lit = mine ? ink("foam") : ink("edge");
      for (let i = 0; i < 3; i++) for (let l = 0; l < Math.floor(tall / 0.55) - (mine ? 1 : 0); l++) dot(c, cam.project([hx + dx + (i - 1) * size * 0.28, tall - 0.3 - l * 0.5, z - 0.76]), mine ? 3.4 : 1.8, lit);
      if (mine) face(c, ([[-0.22, 0], [0.22, 0], [0.22, 0.62], [-0.22, 0.62]] as P2[]).map(([a, b]) => cam.project([hx + dx + a, b, z - 0.76])), ink("teal"));
    });
    c.restore();
    const k = ramp(s, 3.75, 4);
    const top = cam.project([hx + 0.3, 1.6, 2]);
    if (k) {
      glow(c, cam.project([hx, 0.4, 1]), w * 0.13, "teal", 0.24 * k);
      rings(c, cam.project([hx + 0.1, 0, 0]), w * 0.11, 0.4, t, k);
      const r = clamp(h * 0.03, 16, 28);
      const y = top[1] - r * 2.3 - (1 - k) * 50;
      c.save();
      c.globalAlpha = k;
      face(c, [[top[0] - r * 0.72, y + r * 0.68], [top[0] + r * 0.72, y + r * 0.68], [top[0], y + r * 2.1]], ink("teal"));
      c.restore();
      tick(c, [top[0], y], r, k);
    }
  }

  // The shipment itself: by lorry to the port, by ship, then by lorry again.
  const up = ramp(x, SHORE_A - 0.6, SHORE_A + 1.6) * (1 - ramp(x, SHORE_B - 1.6, SHORE_B + 0.6));
  truck(c, cam, Math.min(x, SHORE_A - 1.2), 1 - ramp(x, SHORE_A + 3, SHORE_A + 6));
  truck(c, cam, Math.max(x, SHORE_B + 1.2), ramp(x, SHORE_B - 6, SHORE_B - 3));
  const place: P3 = [x - 0.05, mix(0.62, 1.32 + bob, up), -0.36 * up];
  glow(c, cam.project(place), h * 0.16, home > 0.5 ? "teal" : "blue", 0.3);
  box(c, cam, place, [1.6 - up * 0.52, 0.58 - up * 0.14, 0.62], { stroke: ink("night"), fill: arrival(home), top: arrival(home), width: 1.6, ribs: 10 });
  gate(true);
};
