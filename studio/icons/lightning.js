import { solid } from "./kit.js";
const C = { base: "#FFB81C", shade: "#E08E00", light: "#FFF1B8", cloud: "#8FA3C8", cloudShade: "#6A7EA6" };
const f = (v) => +v.toFixed(2);
// Outline of a puffy cloud: circles left to right; the first and last sit on the flat base line.
const puff = (cs) => {
  const meet = ([x1, y1, r1], [x2, y2, r2]) => {
    const dx = x2 - x1, dy = y2 - y1, d = Math.hypot(dx, dy), a = (d * d + r1 * r1 - r2 * r2) / (2 * d), h = Math.sqrt(r1 * r1 - a * a);
    const px = x1 + (a * dx) / d, py = y1 + (a * dy) / d, ox = (h * dy) / d, oy = (-h * dx) / d;
    return py + oy < py - oy ? [px + ox, py + oy] : [px - ox, py - oy];
  };
  const a = cs[0], z = cs[cs.length - 1];
  const pts = [[a[0], a[1] + a[2]], ...cs.slice(1).map((c, i) => meet(cs[i], c)), [z[0], z[1] + z[2]]];
  const ang = (p, c) => Math.atan2(p[1] - c[1], p[0] - c[0]);
  let d = `M${f(pts[0][0])} ${f(pts[0][1])}`;
  cs.forEach((c, i) => {
    let span = ang(pts[i + 1], c) - ang(pts[i], c);
    while (span < 0) span += 2 * Math.PI;
    d += ` A${c[2]} ${c[2]} 0 ${span > Math.PI ? 1 : 0} 1 ${f(pts[i + 1][0])} ${f(pts[i + 1][1])}`;
  });
  return `${d} Z`;
};
const CLOUD = puff([[13, 18, 5.5], [23, 12.5, 8], [33.5, 17, 6.5]]);
// The bolt starts inside the cloud (its top is hidden) and zigzags down.
const BOLT = "M20.5 20 H30.5 L26.8 29.5 H32.5 L20 44 L23.4 33.5 H17.5 Z";
// Spark strokes either side, mirrored round the bolt's middle (x 25).
const SPARKS = "M11 30 L14.6 31.6 M39 30 L35.4 31.6 M12.5 39.5 L15.8 38.2 M37.5 39.5 L34.2 38.2";
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r;
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
const SPARK_BARS = [[11, 30, 14.6, 31.6], [39, 30, 35.4, 31.6], [12.5, 39.5, 15.8, 38.2], [37.5, 39.5, 34.2, 38.2]].map((b) => bar(...b)).join("");
export default {
  name: "lightning", label: "Lightning", group: "Weather & nature", story: "Storm cloud rumbles, bolt flashes", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BOLT}" fill="${C.base}" stroke="${C.base}" stroke-width="1.6" stroke-linejoin="round"/>
  <g data-part="sparks" opacity="0">
    <path d="${BOLT}" fill="${C.light}" stroke="${C.light}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="${SPARKS}" fill="none" stroke="${C.base}" stroke-width="2.2" stroke-linecap="round"/></g>
  <g data-part="cloud">${solid(CLOUD, { base: C.cloud, shade: C.cloudShade }, 1.6)}
    <path class="hl" d="M16.5 16 A8 8 0 0 1 21 10.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path d="${BOLT}"/>
  <g data-part="sparks" opacity="0">${SPARK_BARS}</g>
  <g data-part="cloud"><path class="gap" d="${CLOUD}"/><path d="${CLOUD}"/></g>`,
  line: `
  <path class="s" d="${BOLT}"/>
  <g data-part="sparks" opacity="0"><path d="${SPARKS}"/></g>
  <g data-part="cloud"><path class="s lt" d="${CLOUD}"/></g>`,
  parts: { sparks: null, cloud: null },
  motion: [
    { verb: "ring", sfx: "thunder", part: "cloud", pivot: [24, 23], style: "rattle", amp: 2.5, tone: "none" },
    { verb: "light", glow: "sparks", flicker: true, hold: 500, tone: "none", delay: 60 },
  ],
  pen: { 0: [27.8, 6.2], 2: [35, 6.4] },
};
