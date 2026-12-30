import { solid } from "./kit.js";
const C = { base: "#F2493A", shade: "#C42C20", light: "#FFD9C2", gold: "#FFC94D", goldShade: "#D99A1A", glow: "#FFE08A" };
// Round paper lantern: gold caps top and bottom, a tassel below, ribs round the paper.
const BODY = "M10 22.5 A14 11.5 0 0 1 38 22.5 A14 11.5 0 0 1 10 22.5 Z";
const RIB = "M24 11 C17.5 13 17.5 32 24 34 C30.5 32 30.5 13 24 11 Z";
const TOP = `x="18" y="7.5" width="12" height="4.5" rx="1.6"`;
const BOTTOM = `x="18" y="33" width="12" height="4.5" rx="1.6"`;
const TASSEL = "M22.6 39 H25.4 L27 42.8 A1 1 0 0 1 26 44 H22 A1 1 0 0 1 21 42.8 Z";
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
// Rays all round, mirrored about the lantern's middle.
const RAYS = [[4.5, 22.5, 7, 22.5], [43.5, 22.5, 41, 22.5], [6.5, 11, 9, 13], [41.5, 11, 39, 13], [6.5, 34, 9, 32], [41.5, 34, 39, 32]];
export default {
  name: "lantern", label: "Paper lantern", group: "Celebration", story: "Lantern sways and glows warm", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rays" opacity="0" fill="none" stroke="${C.gold}" stroke-width="2.2" stroke-linecap="round">
    ${RAYS.map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}"/>`).join("")}</g>
  <g data-part="lantern">
    <path d="M24 4 V8" fill="none" stroke="${C.goldShade}" stroke-width="2" stroke-linecap="round"/>
    <path d="M24 37 V39.5" fill="none" stroke="${C.goldShade}" stroke-width="1.8" stroke-linecap="round"/><path d="${TASSEL}" fill="${C.base}"/>
    ${solid(BODY, C, 1.4)}
    <path data-part="glow" d="${RIB}" fill="${C.glow}" opacity="0"/>
    <path d="${RIB}" fill="none" stroke="${C.shade}" stroke-width="1.6"/>
    <path class="dt" d="M24 11 C9.5 14 9.5 31 24 34 M24 11 C38.5 14 38.5 31 24 34" fill="none" stroke="${C.shade}" stroke-width="1.6"/>
    <path class="hl" d="M13.5 19 A11 9 0 0 1 17.5 14.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    <rect ${TOP} fill="${C.gold}"/><rect ${BOTTOM} fill="${C.gold}"/><rect class="sh" x="18" y="36" width="12" height="1.5" rx=".75" fill="${C.goldShade}"/></g>
</svg>`,
  glyph: `
  <g data-part="rays" opacity="0">${RAYS.map(([a, b, c, d]) => bar(a, b, c, d)).join("")}</g>
  <g data-part="lantern">
    <rect x="23" y="4" width="2" height="4.5" rx="1"/><rect x="23.1" y="36" width="1.8" height="4"/><path d="${TASSEL}"/>
    <path d="${BODY}"/>
    <path class="ko" d="M24 13.6 C19.8 15.4 19.8 29.6 24 31.4 C28.2 29.6 28.2 15.4 24 13.6 Z"/>
    <path data-part="glow" class="lit" d="M24 13.6 C19.8 15.4 19.8 29.6 24 31.4 C28.2 29.6 28.2 15.4 24 13.6 Z" opacity="0"/>
    <rect class="gap" ${TOP}/><rect ${TOP}/><rect class="gap" ${BOTTOM}/><rect ${BOTTOM}/></g>`,
  line: `
  <g data-part="rays" opacity="0"><path d="${RAYS.map(([a, b, c, d]) => `M${a} ${b} L${c} ${d}`).join(" ")}"/></g>
  <g data-part="lantern">
    <path d="M24 4 V7.5"/><path d="M24 37.5 V39"/><path class="s" d="${TASSEL}"/>
    <path class="s" d="${BODY}"/>
    <path d="${RIB}"/>
    <path data-part="glow" class="s lt" d="${RIB}" opacity="0"/>
    <rect class="s" ${TOP}/><rect class="s" ${BOTTOM}/></g>`,
  parts: { rays: null, lantern: null, glow: "lantern" },
  motion: [
    { verb: "ring", part: "lantern", pivot: [24, 4], style: "swing", amp: 5, cycles: 2, tone: "none" },
    { verb: "light", glow: "glow", rays: "rays", flicker: true, hold: 800, tone: "hum" },
  ],
  pen: { 4: [31.4, 6.2], 6: "M25.61 12.77 L24.8 15.82 Q24.23 17.96 24.11 20.17 Q24 22.38 24.11 24.59 L24.11 24.71 Q24.23 27.04 24.83 29.29 L25.61 32.23", 7: "M19.3 9.75 L28.7 9.75", 8: "M19.3 35.25 L28.7 35.25" },
};
