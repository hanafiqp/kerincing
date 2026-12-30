import { solid } from "./kit.js";
const C = { base: "#F2545B", shade: "#C9353D", light: "#FFDDE0", grip: "#FFB020", gripShade: "#DB8A00" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const pill = (x, y, w, h) => { const r = h / 2; return `M${x + r} ${y} H${x + w - r} A${r} ${r} 0 0 1 ${x + w - r} ${y + h} H${x + r} A${r} ${r} 0 0 1 ${x + r} ${y} Z`; };
const CX = 20, CY = 20;
// A fat lens on a short stubby handle; a chunky minus sits on the glass.
const RIM = disc(CX, CY, 15), GLASS = disc(CX, CY, 10.5);
const HANDLE = "M26 32 L36.7 42.7 A4.25 4.25 0 0 0 42.7 36.7 L32 26 Z";
const MINUS = pill(CX - 6.6, CY - 3, 13.2, 6);
export default {
  name: "zoom-out", label: "Zoom out", group: "Arrows & navigation", story: "Lens shrinks, minus squeezes in", color: C.base, accent: C.grip,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(HANDLE, { base: C.grip, shade: C.gripShade }, 1.4)}
  <g data-part="lens">
    <path class="sh" d="${RIM} ${GLASS}" fill-rule="evenodd" fill="${C.shade}" transform="translate(0 1.6)"/>
    <path d="${RIM} ${GLASS}" fill-rule="evenodd" fill="${C.base}"/>
    <path d="${GLASS}" fill="${C.light}"/>
    <path class="hl" d="M10.5 16.5 A9.5 9.5 0 0 1 16.5 10.5" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.8" stroke-linecap="round"/>
    <g data-part="sign"><path d="${MINUS}" fill="${C.base}"/></g></g>
</svg>`,
  glyph: `
  <path d="${HANDLE}"/>
  <g data-part="lens"><path class="gap" d="${RIM}"/><path d="${RIM}"/><path class="ko" d="${GLASS}"/>
    <g data-part="sign"><path d="${MINUS}"/></g></g>`,
  line: `
  <path class="s ac" d="${HANDLE}"/>
  <g data-part="lens"><path class="s" d="${RIM}"/><path class="s lt" d="${GLASS}"/>
    <g data-part="sign"><path class="s" d="${MINUS}"/></g></g>`,
  parts: { lens: null, sign: "lens" },
  motion: [
    { verb: "pop", part: "lens", scale: 0.84, tone: "none", sfx: "shrink" },
    { verb: "pop", part: "sign", scale: 0.7, tone: "none", delay: 60 },
  ],
  pen: { 0: "M30.6 30.6 L41.6 41.6", 1: [52.4, 6.7], 3: "M14.6 20 H25.4" },
};
