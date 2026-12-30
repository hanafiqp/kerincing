import { solid } from "./kit.js";
const C = { base: "#2F8FEA", shade: "#1C6CC0", light: "#D2E8FF", cloud: "#DCEAF8", cloudShade: "#AFC6E2" };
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
const CLOUD = puff([[14, 20, 6], [23.5, 14, 9.5], [33.5, 19, 7]]);
// A raindrop, point up, round bottom.
const drop = (x, y) => `M${x} ${y} C${x + 1.4} ${y + 2.7} ${x + 3.6} ${y + 4.4} ${x + 3.6} ${y + 6.4} A3.6 3.6 0 0 1 ${x - 3.6} ${y + 6.4} C${x - 3.6} ${y + 4.4} ${x - 1.4} ${y + 2.7} ${x} ${y} Z`;
const DROPS = [[13.5, 29.5], [24, 32.5], [34.5, 29.5]].map(([x, y]) => drop(x, y)).join(" ");
// Rain falls in the gaps between and beside the hanging drops, from under the cloud to the ground.
const COLS = [9, 18.75, 29.25, 39];
const dash = (x, y1, y2) => `<rect x="${x - 1}" y="${y1}" width="2" height="${y2 - y1}" rx="1"/>`;
export default {
  name: "rain-cloud", label: "Rain cloud", group: "Weather & nature", story: "Cloud shivers, rain pours down", color: C.base, accent: "#4fb3ee",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="rain" d="${COLS.map((x) => `M${x} 28.5 V44`).join(" ")}" fill="none" stroke="${C.base}" stroke-width="2" stroke-linecap="round" stroke-dasharray="2.5 3" opacity="0"/>
  <g data-part="cloud">${solid(CLOUD, { base: C.cloud, shade: C.cloudShade }, 1.6)}
    <path class="hl" d="M17 17.5 A7 7 0 0 1 21.5 12" fill="none" stroke="#fff" stroke-opacity=".8" stroke-width="2" stroke-linecap="round"/></g>
  <path d="${DROPS}" fill="${C.base}"/>
  <path class="dt" d="M11.7 35.8 A2.2 2.2 0 0 0 12.8 37.6 M22.2 38.8 A2.2 2.2 0 0 0 23.3 40.6 M32.7 35.8 A2.2 2.2 0 0 0 33.8 37.6" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="1.2" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="rain" opacity="0">${COLS.map((x) => dash(x, 28.5, 31) + dash(x, 34, 36.5) + dash(x, 39.5, 42)).join("")}</g>
  <g data-part="cloud"><path d="${CLOUD}"/></g>
  <path class="gap" d="${DROPS}"/><path d="${DROPS}"/>`,
  line: `
  <g data-part="rain" class="liq" opacity="0"><path d="${COLS.map((x) => `M${x} 28.5 V30.5 M${x} 34 V36 M${x} 39.5 V41.5`).join(" ")}"/></g>
  <g data-part="cloud"><path class="s lt" d="${CLOUD}"/></g>
  <path class="s" d="${DROPS}"/>`,
  parts: { rain: null, cloud: null },
  motion: [{ verb: "pour", sfx: "rain", part: "cloud", pivot: [24, 26], angle: -4, hold: 800, stream: "rain" }],
  pen: { 1: [38, 6.4] },
};
