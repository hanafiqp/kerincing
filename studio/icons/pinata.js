import { solid } from "./kit.js";
const C = { base: "#7CC63A", shade: "#559A1F", light: "#E6F7CF", pink: "#FF5FA8", blue: "#3FA9F5", gold: "#FFC94D", candy: "#FF5A6E" };
const f = (v) => +v.toFixed(2);
// A five-point star pinata with soft round tips, hung from a rope at its top point.
const CX = 24, CY = 25.5, RO = 16, RI = 8.6, TIP = 3.2;
const pts = Array.from({ length: 10 }, (_, i) => {
  const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? RI : RO;
  return [CX + r * Math.cos(a), CY + r * Math.sin(a)];
});
const toward = ([x1, y1], [x2, y2], d) => { const L = Math.hypot(x2 - x1, y2 - y1); return [f(x1 + ((x2 - x1) / L) * d), f(y1 + ((y2 - y1) / L) * d)]; };
const STAR = pts.map((p, i) => {
  if (i % 2) return `L${f(p[0])} ${f(p[1])}`;
  const a = toward(p, pts[(i + 9) % 10], TIP), b = toward(p, pts[i + 1], TIP);
  return `${i ? "L" : "M"}${a[0]} ${a[1]} Q${f(p[0])} ${f(p[1])} ${b[0]} ${b[1]}`;
}).join(" ") + " Z";
const FACE = `M${CX - 6} ${CY} A6 6 0 0 1 ${CX + 6} ${CY} A6 6 0 0 1 ${CX - 6} ${CY} Z`;
// Two paper ribbons hang from the middle of the star.
const R1 = [[22, 32], [20.5, 35.5], [22, 38.5], [19, 42.5]], R2 = [[26, 32], [27.5, 35.5], [26, 38.5], [29, 42.5]];
const rib = ([a, b, c, d]) => `M${a.join(" ")} C${b.join(" ")} ${c.join(" ")} ${d.join(" ")}`;
const STREAM = `${rib(R1)} ${rib(R2)}`;
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r;
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
// Whack lines where the stick hits (left; it swings away to the right), and candy that drops out below.
const WHACK = [[4.5, 27, 7.5, 28.5], [4, 32.5, 7.2, 32.5], [4.5, 38, 7.5, 36.5]];
const CANDY = [[14.5, 43.5], [33.5, 43.5]];
const candy = ([x, y], paint = "", cls = "") => `<circle${cls} cx="${x}" cy="${y}" r="1.9"${paint}/>`;
export default {
  name: "pinata", label: "Pinata", group: "Celebration", story: "Whack! It swings, candy drops", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="whack" opacity="0" fill="none" stroke="${C.gold}" stroke-width="2.2" stroke-linecap="round">
    ${WHACK.map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}"/>`).join("")}</g>
  <g data-part="candy" opacity="0">${CANDY.map((p, i) => candy(p, ` fill="${[C.candy, C.blue][i]}"`)).join("")}
    <path class="dt" d="M11.6 42.5 L12.4 44.5 M17.4 42.5 L16.6 44.5 M30.6 42.5 L31.4 44.5 M36.4 42.5 L35.6 44.5" fill="none" stroke="${C.gold}" stroke-width="1.6" stroke-linecap="round"/></g>
  <g data-part="pinata">
    <path d="M24 4 V10" fill="none" stroke="#B07A42" stroke-width="2" stroke-linecap="round"/>
    <path d="${rib(R1)}" fill="none" stroke="${C.pink}" stroke-width="2" stroke-linecap="round"/>
    <path d="${rib(R2)}" fill="none" stroke="${C.blue}" stroke-width="2" stroke-linecap="round"/>
    ${solid(STAR, C, 1.4)}
    <path class="dt" d="M13 19.5 H35 M15 31 H33" fill="none" stroke="${C.gold}" stroke-width="1.6"/>
    <path d="${FACE}" fill="${C.pink}"/>
    <path class="dt" d="M19 25.5 H29" fill="none" stroke="${C.gold}" stroke-width="1.6"/>
    <path class="hl" d="M20.5 13.5 L22.5 10.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="whack" opacity="0">${WHACK.map(([a, b, c, d]) => bar(a, b, c, d)).join("")}</g>
  <g data-part="candy" opacity="0">${CANDY.map((p) => candy(p)).join("")}</g>
  <g data-part="pinata">
    <rect x="23" y="4" width="2" height="6.5" rx="1"/>
    ${bar(22, 32, 19, 42.5, 2)}${bar(26, 32, 29, 42.5, 2)}
    <path d="${STAR}"/><path class="ko" d="${FACE}"/></g>`,
  line: `
  <g data-part="whack" opacity="0"><path d="${WHACK.map(([a, b, c, d]) => `M${a} ${b} L${c} ${d}`).join(" ")}"/></g>
  <g data-part="candy" opacity="0">${CANDY.map((p) => candy(p, "", ' class="s lt"')).join("")}</g>
  <g data-part="pinata">
    <path d="M24 4 V9.5"/><path d="${STREAM}"/>
    <path class="s" d="${STAR}"/><path class="s lt" d="${FACE}"/></g>`,
  parts: { whack: null, candy: null, pinata: null },
  motion: [
    { verb: "light", glow: "candy", rays: "whack", hold: 700, tone: "none" },
    { verb: "ring", part: "pinata", pivot: [24, 4], style: "swing", amp: -14, cycles: 3, tone: "tick" },
    { verb: "slide", part: "candy", by: [0, 3], material: "switch", hold: 500, delay: 80 },
  ],
  pen: { 5: [21.8, 6.7] },
};
