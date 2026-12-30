import { solid } from "./kit.js";
const C = { base: "#4DA6F2", shade: "#2B80CC", light: "#D3EAFD", back: "#B9DCFA", backShade: "#8DBFEA" };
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
// A big cloud in front, a small one floating behind it, up and to the right.
const FRONT = puff([[11, 32, 6], [21, 24, 10], [32.5, 30, 8]]);
const BACK = puff([[27.5, 15, 4], [33.5, 11, 6.5], [39.5, 15.5, 3.5]]);
export default {
  name: "cloud", label: "Cloud", group: "Weather & nature", story: "Two clouds drift and bob past", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="back">${solid(BACK, { base: C.back, shade: C.backShade }, 1.2)}</g>
  <g data-part="front">${solid(FRONT, C, 1.8)}
    <path class="hl" d="M14 27 A10 10 0 0 1 21 17" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    <path class="dt" d="M12 35 H30" fill="none" stroke="${C.light}" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="back"><path class="t2" d="${BACK}"/></g>
  <g data-part="front"><path class="gap" d="${FRONT}"/><path d="${FRONT}"/><path class="ko dt" d="M12.5 34.2 H29.5 V35.8 H12.5 Z"/></g>`,
  line: `
  <g data-part="back"><path class="s lt" d="${BACK}"/></g>
  <g data-part="front"><path class="s" d="${FRONT}"/><path class="dt" d="M13 33.5 H28"/></g>`,
  parts: { back: null, front: null },
  motion: [
    { verb: "ring", part: "front", pivot: [22, 46], amp: 5, cycles: 2, tone: "none", sfx: "swoosh" },
    { verb: "ring", part: "back", pivot: [33, 46], amp: -7, cycles: 2, tone: "none", delay: 120 },
  ],
  pen: { 1: [60.8, 6.9] },
};
