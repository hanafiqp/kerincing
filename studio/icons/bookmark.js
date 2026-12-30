import { solid, gloss } from "./kit.js";
const C = { base: "#FF6B57", shade: "#D94A36", light: "#FFE0DA", ribbon: "#FFC233", ribbonShade: "#E09A00" };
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
const BOOK = "M13 4 H35 A4 4 0 0 1 39 8 V29 A4 4 0 0 1 35 33 H13 A4 4 0 0 1 9 29 V8 A4 4 0 0 1 13 4 Z";
const LABEL = `x="16" y="10" width="17" height="8" rx="2.5"`;
// The ribbon runs between the pages and hangs out under the book; its end is cut in a V.
const RIBBON = round([[25.5, 22], [33.5, 22], [33.5, 43.5], [29.5, 39.5], [25.5, 43.5]], 1.4);
export default {
  name: "bookmark", label: "Bookmark", group: "Interface", story: "Ribbon tugs down, springs back up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="ribbon">${solid(RIBBON, { base: C.ribbon, shade: C.ribbonShade }, 1.2)}</g>
  ${solid(BOOK, C, 1.8)}
  <rect class="dt" x="12" y="4" width="2" height="29" fill="${C.shade}"/>
  <rect ${LABEL} fill="${C.light}"/>
  <rect class="dt" x="19" y="13" width="11" height="2" rx="1" fill="${C.base}" opacity=".5"/>
  ${gloss(18, 22, 10)}
</svg>`,
  glyph: `
  <g data-part="ribbon"><path d="${RIBBON}"/></g>
  <path class="gap" d="${BOOK}"/><path d="${BOOK}"/><rect class="ko" ${LABEL}/>`,
  line: `
  <g data-part="ribbon"><path class="s" d="${RIBBON}"/></g>
  <path class="s" d="${BOOK}"/><rect class="s lt" ${LABEL}/>`,
  parts: { ribbon: null },
  motion: [{ verb: "slide", part: "ribbon", by: [0, 3.5], hold: 260, material: "drawer", sfx: "tuck" }],
  pen: { 1: [29.6, 7.4] },
};
