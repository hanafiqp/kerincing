import { solid } from "./kit.js";
const C = { base: "#FFB020", shade: "#DB8A00", light: "#FFF0C2" };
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
const rect = (x, y, w, h, r) => `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w} ${y + r} V${y + h - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x} ${y + h - r} V${y + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`;
// Four fat corner brackets around a small screen. Top-left bracket, mirrored for the others.
const TL = [[5, 5], [19.5, 5], [19.5, 12.2], [12.2, 12.2], [12.2, 19.5], [5, 19.5]];
const CORNERS = [["cornerTL", 1, 1], ["cornerTR", -1, 1], ["cornerBL", 1, -1], ["cornerBR", -1, -1]]
  .map(([n, sx, sy]) => [n, round(TL.map(([x, y]) => [sx > 0 ? x : 48 - x, sy > 0 ? y : 48 - y]), 2.4), [-2.5 * sx, -2.5 * sy]]);
const SCREEN = rect(16.5, 17.5, 15, 13, 2.6);
export default {
  name: "fullscreen", label: "Fullscreen", group: "Arrows & navigation", story: "Corners spring out, the screen grows", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${CORNERS.map(([n, d]) => `<g data-part="${n}">${solid(d, C, 1.4)}</g>`).join("")}
  <g data-part="screen">${solid(SCREEN, { base: C.light, shade: C.shade }, 1.2)}</g>
</svg>`,
  glyph: `
  ${CORNERS.map(([n, d]) => `<g data-part="${n}"><path d="${d}"/></g>`).join("")}
  <g data-part="screen"><path class="t2" d="${SCREEN}"/></g>`,
  line: `
  ${CORNERS.map(([n, d]) => `<g data-part="${n}"><path class="s" d="${d}"/></g>`).join("")}
  <g data-part="screen"><path class="s lt" d="${SCREEN}"/></g>`,
  parts: { cornerTL: null, cornerTR: null, cornerBL: null, cornerBR: null, screen: null },
  motion: [
    ...CORNERS.map(([n, , by], i) => ({ verb: "slide", part: n, by, hold: 300, material: "none", ...(i ? {} : { sfx: "grow" }) })),
    { verb: "pop", part: "screen", scale: 1.3, tone: "none", delay: 40 },
  ],
  pen: { 0: "M8.6 18.2 L8.6 8.6 L18.2 8.6", 1: "M39.4 18.2 L39.4 8.6 L29.8 8.6", 2: "M8.6 29.8 L8.6 39.4 L18.2 39.4", 3: "M39.4 29.8 L39.4 39.4 L29.8 39.4", 4: [13.4, 6.2] },
};
