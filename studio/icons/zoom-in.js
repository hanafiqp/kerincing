import { solid } from "./kit.js";
const C = { base: "#3CCB6C", shade: "#24A453", light: "#DDF8E6", grip: "#2F9BFF", gripShade: "#1A74D1" };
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
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const CX = 20, CY = 20, a = 2.9, b = 6.4;
// A fat lens on a short stubby handle; a chunky plus sits on the glass.
const RIM = disc(CX, CY, 15), GLASS = disc(CX, CY, 10.5);
const HANDLE = "M26 32 L36.7 42.7 A4.25 4.25 0 0 0 42.7 36.7 L32 26 Z";
const PLUS = round([[-a, -b], [a, -b], [a, -a], [b, -a], [b, a], [a, a], [a, b], [-a, b], [-a, a], [-b, a], [-b, -a], [-a, -a]]
  .map(([x, y]) => [CX + x, CY + y]), 1.4);
export default {
  name: "zoom-in", label: "Zoom in", group: "Arrows & navigation", story: "Lens swells, plus pops bigger", color: C.base, accent: C.grip,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(HANDLE, { base: C.grip, shade: C.gripShade }, 1.4)}
  <g data-part="lens">
    <path class="sh" d="${RIM} ${GLASS}" fill-rule="evenodd" fill="${C.shade}" transform="translate(0 1.6)"/>
    <path d="${RIM} ${GLASS}" fill-rule="evenodd" fill="${C.base}"/>
    <path d="${GLASS}" fill="${C.light}"/>
    <path class="hl" d="M10.5 16.5 A9.5 9.5 0 0 1 16.5 10.5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.8" stroke-linecap="round"/>
    <g data-part="sign"><path d="${PLUS}" fill="${C.base}"/></g></g>
</svg>`,
  glyph: `
  <path d="${HANDLE}"/>
  <g data-part="lens"><path class="gap" d="${RIM}"/><path d="${RIM}"/><path class="ko" d="${GLASS}"/>
    <g data-part="sign"><path d="${PLUS}"/></g></g>`,
  line: `
  <path class="s ac" d="${HANDLE}"/>
  <g data-part="lens"><path class="s" d="${RIM}"/><path class="s lt" d="${GLASS}"/>
    <g data-part="sign"><path class="s" d="${PLUS}"/></g></g>`,
  parts: { lens: null, sign: "lens" },
  motion: [
    { verb: "pop", part: "lens", scale: 1.18, tone: "pop", sfx: "grow" },
    { verb: "pop", part: "sign", scale: 1.35, tone: "none", delay: 60 },
  ],
  pen: { 0: "M30.6 30.6 L41.6 41.6", 1: [52.4, 6.7], 3: "M20 14.6 V25.4 M14.6 20 H25.4" },
};
