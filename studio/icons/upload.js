import { solid, gloss } from "./kit.js";
const C = { base: "#5B6CFF", shade: "#3D4CD1", light: "#DCE6FF" };
const f = (n) => +n.toFixed(2);
// Polygon with every corner rounded (quadratic curve through the corner).
const round = (pts, r) => pts.map((p, i) => {
  const a = pts[(i + pts.length - 1) % pts.length], b = pts[(i + 1) % pts.length];
  const la = Math.hypot(a[0] - p[0], a[1] - p[1]), lb = Math.hypot(b[0] - p[0], b[1] - p[1]);
  const k = Math.min(r, la / 2, lb / 2);
  const p1 = [p[0] + ((a[0] - p[0]) * k) / la, p[1] + ((a[1] - p[1]) * k) / la];
  const p2 = [p[0] + ((b[0] - p[0]) * k) / lb, p[1] + ((b[1] - p[1]) * k) / lb];
  return `${i ? "L" : "M"}${f(p1[0])} ${f(p1[1])} Q${f(p[0])} ${f(p[1])} ${f(p2[0])} ${f(p2[1])}`;
}).join(" ") + " Z";
// An open tray; the arrow's tail stands in it, behind the front lip.
const TRAY = "M6 28 A2.5 2.5 0 0 1 11 28 V33 A2 2 0 0 0 13 35 H35 A2 2 0 0 0 37 33 V28 A2.5 2.5 0 0 1 42 28 V38.5 A4 4 0 0 1 38 42.5 H10 A4 4 0 0 1 6 38.5 Z";
const ARROW = round([[24, 7.5], [34, 19.5], [27.5, 19.5], [27.5, 40], [20.5, 40], [20.5, 19.5], [14, 19.5]], 2.2);
export default {
  name: "upload", label: "Upload", group: "Interface", story: "Tray springs, arrow shoots up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="arrow">${solid(ARROW, C, 1.4)}${gloss(22, 21, 3)}</g>
  <g data-part="tray">${solid(TRAY, C, 1.6)}
    <rect class="dt" x="14" y="38" width="20" height="1.8" rx=".9" fill="${C.light}" opacity=".6"/></g>
</svg>`,
  glyph: `
  <g data-part="arrow"><path d="${ARROW}"/></g>
  <g data-part="tray"><path class="gap" d="${TRAY}"/><path d="${TRAY}"/></g>`,
  line: `
  <g data-part="arrow"><path class="s" d="${ARROW}"/></g>
  <g data-part="tray"><path class="s" d="${TRAY}"/></g>`,
  parts: { arrow: null, tray: null },
  motion: [
    { verb: "press", sfx: "sent", part: "tray", depth: 1.4 },
    { verb: "slide", sfx: "none", part: "arrow", by: [0, -4], hold: 260, material: "switch", delay: 70 },
  ],
  pen: { 0: "M24 9.85 L24 38.7 M32.59 18.35 L24 9.85 L15.41 18.35", 1: [55.4, 7.4] },
};
