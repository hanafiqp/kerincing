import { solid } from "./kit.js";
const C = { base: "#FFB547", shade: "#D98A12", light: "#FFEFC8", gem: "#CDEFFF", gemShade: "#8FD3F5" };
// A ring band as one path: outer circle one way, inner circle the other way, so the hole belongs to this ring only.
const band = (cx, cy, R, r) =>
  `M${cx - R} ${cy} A${R} ${R} 0 1 0 ${cx + R} ${cy} A${R} ${R} 0 1 0 ${cx - R} ${cy} Z ` +
  `M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} Z`;
const RING_L = band(17, 30.5, 12.5, 7.6), RING_R = band(31, 30.5, 12.5, 7.6);
// Line layer: thicker bands (smaller holes) and the diamond sits straight on the band (no setting), less navy in fun.
const RING_L_L = band(17, 30.5, 12.5, 6.8), RING_R_L = band(31, 30.5, 12.5, 6.8);
const GEM_L = "M26.5 13 L28.7 9.5 H33.3 L35.5 13 L31 19 Z";
// The diamond sits in a small setting on top of the right ring.
const SETTING = `x="28.5" y="15.5" width="5" height="4" rx="1.4"`;
const GEM = "M27 13 L29 10 H33 L35 13 L31 18 Z";
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
// Glints round the diamond, mirrored about it so they grow out from it.
const GLINTS = [[25, 10.5, 22.5, 9], [37, 10.5, 39.5, 9], [24.5, 15, 22, 15.5], [37.5, 15, 40, 15.5]];
export default {
  name: "wedding-rings", label: "Wedding rings", group: "Celebration", story: "Rings clink, the diamond glints", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="glints" opacity="0" fill="none" stroke="${C.gemShade}" stroke-width="2" stroke-linecap="round">
    ${GLINTS.map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}"/>`).join("")}</g>
  <g data-part="rings">
    ${solid(RING_L, C, 1.4)}
    <path class="sh" d="${RING_R}" fill="${C.shade}" transform="translate(0 1.4)"/>
    <path d="${RING_R}" fill="#FFC56B"/>
    <rect ${SETTING} fill="${C.shade}"/>
    <path d="${GEM}" fill="${C.gem}"/>
    <path class="dt" d="M27 13 H35 M29 10 L31 18 L33 10" fill="none" stroke="${C.gemShade}" stroke-width="1.6" stroke-linejoin="round"/>
    <path data-part="gemGlow" d="${GEM}" fill="#fff" opacity="0"/>
    <path class="hl" d="M7.2 27 A10 10 0 0 1 11.2 21.2 M21.2 27 A10 10 0 0 1 25.2 21.2" fill="none" stroke="#fff" stroke-opacity=".55" stroke-width="1.8" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="glints" opacity="0">${GLINTS.map(([a, b, c, d]) => bar(a, b, c, d)).join("")}</g>
  <g data-part="rings">
    <path d="${RING_L}"/>
    <path class="gap" d="${RING_R}"/><path d="${RING_R}"/>
    <rect class="gap" ${SETTING}/><rect ${SETTING}/>
    <path class="gap" d="${GEM}"/><path d="${GEM}"/><path class="ko dt" d="M29.4 13 H32.6 L31 15.4 Z"/>
    <path data-part="gemGlow" class="lit" d="M29.2 12.6 L30 11.4 H32 L32.8 12.6 L31 15 Z" opacity="0"/></g>`,
  line: `
  <g data-part="glints" opacity="0"><path d="${GLINTS.map(([a, b, c, d]) => `M${a} ${b} L${c} ${d}`).join(" ")}"/></g>
  <g data-part="rings">
    <path class="s" d="${RING_L_L}"/>
    <path class="s" d="${RING_R_L}"/>
    <path class="s lt" d="${GEM_L}"/>
    <path data-part="gemGlow" class="lit" d="M29.6 12.8 L30.3 11.8 H31.7 L32.4 12.8 L31 14.6 Z" opacity="0"/></g>`,
  parts: { glints: null, rings: null, gemGlow: "rings" },
  motion: [
    { verb: "ring", part: "rings", pivot: [24, 42], style: "rattle", amp: 3, tone: "bell", pitch: 2093 },
    { verb: "light", glow: "gemGlow", rays: "glints", hold: 600, tone: "none", delay: 120 },
  ],
};
