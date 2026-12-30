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
  pen: { 1: [8.6, 5.6, "M7.52 29.02 L7.56 28.8 Q7.68 27.99 7.96 27.22 Q8.24 26.45 8.66 25.75 L8.86 25.43 Q9.32 24.66 9.92 24 L9.97 23.95 Q10.53 23.34 11.18 22.85 Q11.83 22.35 12.57 21.99 L12.77 21.89 Q13.71 21.43 14.72 21.18 L14.94 21.13 Q15.73 20.93 16.55 20.9 Q17.37 20.86 18.19 20.96 L18.26 20.97 Q19.15 21.09 19.99 21.38 L20.34 21.51 Q21.12 21.77 21.83 22.19 Q22.54 22.6 23.16 23.14 L23.32 23.29 Q24.11 23.97 24.73 24.81 L24.86 24.99 Q25.34 25.65 25.69 26.4 Q26.04 27.14 26.26 27.93 L26.28 28 Q26.51 28.87 26.57 29.76 L26.58 29.91 Q26.64 30.95 26.48 31.98 L26.44 32.2 Q26.32 33.01 26.04 33.78 Q25.76 34.55 25.34 35.25 L25.14 35.57 Q24.68 36.34 24.08 37 L24.03 37.05 Q23.47 37.66 22.82 38.15 Q22.17 38.65 21.43 39.01 L21.23 39.11 Q20.29 39.57 19.28 39.82 L19.06 39.87 Q18.27 40.07 17.45 40.1 Q16.63 40.14 15.81 40.04 L15.74 40.03 Q14.85 39.91 14.01 39.62 L13.66 39.49 Q12.88 39.23 12.17 38.81 Q11.46 38.4 10.84 37.86 L10.68 37.71 Q9.89 37.03 9.27 36.19 L9.14 36.01 Q8.66 35.35 8.31 34.6 Q7.96 33.86 7.74 33.07 L7.72 33 Q7.49 32.13 7.43 31.24 L7.42 31.09 Q7.36 30.05 7.52 29.02 Z"], 2: [20, 5.6, "M21.52 29.02 L21.56 28.8 Q21.68 27.99 21.96 27.22 Q22.24 26.45 22.66 25.75 L22.86 25.43 Q23.32 24.66 23.92 24 L23.97 23.95 Q24.53 23.34 25.18 22.85 Q25.83 22.35 26.57 21.99 L26.77 21.89 Q27.71 21.43 28.72 21.18 L28.94 21.13 Q29.73 20.93 30.55 20.9 Q31.37 20.86 32.19 20.96 L32.26 20.97 Q33.15 21.09 33.99 21.38 L34.34 21.51 Q35.12 21.77 35.83 22.19 Q36.54 22.6 37.16 23.14 L37.32 23.29 Q38.11 23.97 38.73 24.81 L38.86 24.99 Q39.34 25.65 39.69 26.4 Q40.04 27.14 40.26 27.93 L40.28 28 Q40.51 28.87 40.57 29.76 L40.58 29.91 Q40.64 30.95 40.48 31.98 L40.44 32.2 Q40.32 33.01 40.04 33.78 Q39.76 34.55 39.34 35.25 L39.14 35.57 Q38.68 36.34 38.08 37 L38.03 37.05 Q37.47 37.66 36.82 38.15 Q36.17 38.65 35.43 39.01 L35.23 39.11 Q34.29 39.57 33.28 39.82 L33.06 39.87 Q32.27 40.07 31.45 40.1 Q30.63 40.14 29.81 40.04 L29.74 40.03 Q28.85 39.91 28.01 39.62 L27.66 39.49 Q26.88 39.23 26.17 38.81 Q25.46 38.4 24.84 37.86 L24.68 37.71 Q23.89 37.03 23.27 36.19 L23.14 36.01 Q22.66 35.35 22.31 34.6 Q21.96 33.86 21.74 33.07 L21.72 33 Q21.49 32.13 21.43 31.24 L21.42 31.09 Q21.36 30.05 21.52 29.02 Z"], 3: "M33.16 15.94 L31.01 12.81 L32.55 10.57" },
};
