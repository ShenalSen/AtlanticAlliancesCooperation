import { TAU, arrival, clamp, dot, glow, ink, label, line, mix, ramp, rings, type Draw, type P2, type P3 } from "./draw";
import { land } from "./land";

const rad = Math.PI / 180;
const home = [80.7, 7.6] as const;
const island: P2[] = [[79.9, 9.8], [80.3, 9.7], [80.9, 9.0], [81.3, 8.4], [81.7, 7.7], [81.8, 7.0], [81.3, 6.3], [80.6, 5.95], [80.1, 6.2], [79.85, 7.0], [79.8, 8.0], [80.0, 8.8], [80.1, 9.4]];

/** Direction and distance, in degrees, of where each route begins. All start beyond the horizon, so none suggests a real place. */
const routes = [[18, 112], [52, 104], [86, 118], [128, 108], [168, 116], [212, 106], [246, 114], [284, 105], [322, 116]];

const onGlobe = (lon: number, lat: number): P3 => [Math.cos(lat * rad) * Math.sin(lon * rad), Math.sin(lat * rad), Math.cos(lat * rad) * Math.cos(lon * rad)];

/** Every land dot as x, y, z, worked out once. */
const dots = new Float32Array(land.flatMap(([lat, ...lons]) => lons.flatMap((lon) => onGlobe(lon, lat))));

/** The point a given bearing and distance away from Sri Lanka. */
function away(bearing: number, distance: number): P3 {
  const [lon, lat, b, d] = [home[0] * rad, home[1] * rad, bearing * rad, distance * rad];
  const lat2 = Math.asin(Math.sin(lat) * Math.cos(d) + Math.cos(lat) * Math.sin(d) * Math.cos(b));
  const lon2 = lon + Math.atan2(Math.sin(b) * Math.sin(d) * Math.cos(lat), Math.cos(d) - Math.sin(lat) * Math.sin(lat2));
  return onGlobe(lon2 / rad, lat2 / rad);
}

/** Home, hero: the night side of the Earth. Blue routes rise over the horizon and turn teal as they land on Sri Lanka. */
export const drawGlobe: Draw = (f) => {
  const { ctx: c, w, h, t, enter } = f;
  const wide = w > 900;
  const R = wide ? Math.min(h * 0.435, w * 0.3) : Math.min(w * 0.44, h * 0.25);
  const [cx, cy] = wide ? [w * 0.6, h * 0.53] : [w * 0.54, h * 0.28];
  const lon0 = (home[0] - 4 + Math.sin(t * 0.09) * 7 - f.tilt.x * 6) * rad;
  const lat0 = (home[1] - 7 + f.tilt.y * 4) * rad;
  const turn = ([x, y, z]: P3): P3 => {
    const x1 = x * Math.cos(lon0) - z * Math.sin(lon0);
    const z1 = x * Math.sin(lon0) + z * Math.cos(lon0);
    return [x1, y * Math.cos(lat0) - z1 * Math.sin(lat0), y * Math.sin(lat0) + z1 * Math.cos(lat0)];
  };
  const put = (p: P3): P2 => {
    const [x, y] = turn(p);
    return [cx + x * R, cy - y * R];
  };

  // Air glow at the edge, strongest at the top left where the sun is about to rise.
  const air = c.createRadialGradient(cx, cy, R * 0.96, cx, cy, R * 1.28);
  air.addColorStop(0, ink("blue", 0.5 * enter));
  air.addColorStop(0.25, ink("blue", 0.16 * enter));
  air.addColorStop(1, ink("blue", 0));
  c.fillStyle = air;
  c.fillRect(cx - R * 1.3, cy - R * 1.3, R * 2.6, R * 2.6);
  const body = c.createRadialGradient(cx - R * 0.45, cy - R * 0.55, R * 0.1, cx, cy, R);
  body.addColorStop(0, ink("line"));
  body.addColorStop(0.5, ink("shelf"));
  body.addColorStop(1, ink("deep"));
  dot(c, [cx, cy], R, ink("deep"));
  c.beginPath();
  c.arc(cx, cy, R, 0, TAU);
  c.fillStyle = body;
  c.fill();

  const arc = (at: (k: number) => P3, steps: number) => {
    let run: P2[] = [];
    for (let i = 0; i <= steps; i++) {
      const p = at(i / steps);
      if (turn(p)[2] > 0) run.push(put(p));
      else {
        line(c, run, ink("edge", 0.2 * enter));
        run = [];
      }
    }
    line(c, run, ink("edge", 0.2 * enter));
  };
  for (let a = 0; a < 360; a += 15) arc((k) => onGlobe(a, mix(-85, 85, k)), 36);
  for (let b = -75; b <= 75; b += 15) arc((k) => onGlobe(k * 360, b), 80);

  // Dots of similar brightness are filled together, which is much faster than one by one.
  const size = R * 0.0051;
  const shades = Array.from({ length: 8 }, () => new Path2D());
  const [sinLon, cosLon, sinLat, cosLat] = [Math.sin(lon0), Math.cos(lon0), Math.sin(lat0), Math.cos(lat0)];
  for (let i = 0; i < dots.length; i += 3) {
    const depth = dots[i] * sinLon + dots[i + 2] * cosLon;
    const z = dots[i + 1] * sinLat + depth * cosLat;
    if (z < 0.03) continue;
    const x = dots[i] * cosLon - dots[i + 2] * sinLon;
    const y = dots[i + 1] * cosLat - depth * sinLat;
    // Land catches a little light on the side that faces the coming sunrise.
    const lit = clamp(0.5 - x * 0.35 + y * 0.35);
    const show = ramp(enter * 1.5 - (1 - z) * 0.5, 0, 1);
    const shade = shades[Math.min(7, Math.floor((0.46 + lit * 0.54) * show * 8))];
    const r = Math.max(0.7, size * (0.42 + z * 0.78));
    const [px, py] = [cx + x * R, cy - y * R];
    shade.moveTo(px + r, py);
    shade.arc(px, py, r, 0, TAU);
  }
  shades.forEach((shade, i) => {
    c.fillStyle = ink("mist", (i + 0.5) / 8);
    c.fill(shade);
  });

  const end = onGlobe(...home);
  routes.forEach(([bearing, distance], i) => {
    const start = away(bearing, distance);
    const angle = distance * rad;
    const at = (k: number): P3 => {
      const [a, b] = [Math.sin((1 - k) * angle) / Math.sin(angle), Math.sin(k * angle) / Math.sin(angle)];
      const lift = 1 + 0.46 * Math.sin(k * Math.PI);
      return [(start[0] * a + end[0] * b) * lift, (start[1] * a + end[1] * b) * lift, (start[2] * a + end[2] * b) * lift];
    };
    const seen = (p: P3) => {
      const [x, y, z] = turn(p);
      return z > 0 || Math.hypot(x, y) > 1;
    };
    const head = ((t * 0.085 + i * 0.37) % 1.25) * 1.05;
    const steps = 64;
    for (let s = 0; s < steps; s++) {
      const [k0, k1] = [s / steps, (s + 1) / steps];
      if (k1 > enter * 1.02) break;
      const [a, b] = [at(k0), at(k1)];
      if (!seen(a) || !seen(b)) continue;
      const near = ramp(k1, 0.72, 0.92);
      const tail = k1 <= head ? clamp(1 - (head - k1) / 0.4) : 0;
      line(c, [put(a), put(b)], arrival(near, 0.5 + tail * 0.5), 1.3 + tail * 2.4);
    }
    if (head < 1 && enter === 1 && seen(at(head))) {
      const q = put(at(head));
      const near = ramp(head, 0.72, 0.92);
      glow(c, q, R * 0.05, near > 0.5 ? "teal" : "blue", 0.6);
      dot(c, q, R * 0.014, arrival(near));
      dot(c, q, R * 0.006, ink("foam"));
    }
  });

  const q = put(end);
  glow(c, q, R * 0.24, "teal", 0.5 * enter);
  rings(c, q, R * 0.17, 0.94, t, enter);
  const shape = island.map(([lon, lat]) => put(onGlobe(lon, lat)));
  c.save();
  c.globalAlpha = enter;
  line(c, shape, ink("teal"), 2, true);
  c.beginPath();
  shape.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y)));
  c.fillStyle = ink("teal", 0.85);
  c.fill();
  c.restore();
  label(f, "Sri Lanka", [q[0], q[1] + R * 0.125], { alpha: enter, back: "deep" });
};
