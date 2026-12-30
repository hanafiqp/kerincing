import { solid } from "./kit.js";
const C = { base: "#FF4D6D", shade: "#D12F4E", light: "#FFDCE3" };
const STEEL = { base: "#B4C3D8", shade: "#8798B0" };
// Combination pliers upright: two steel jaws on top, a rivet where the arms cross, red grips spread below.
// Each arm is one rigid piece (jaw + grip) that turns about the rivet.
const bar = (x1, y1, x2, y2, w) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z`; };
const P = [24, 21];
const JAW_A = "M16 22 L15.3 9 Q15.5 4 19.3 4 Q21 4 21.2 5.6 L23.4 22 Z";
const JAW_B = "M32 22 L32.7 9 Q32.5 4 28.7 4 Q27 4 26.8 5.6 L24.6 22 Z";
const GRIP_A = bar(26, 25, 34, 39.5, 8.5);
const GRIP_B = bar(22, 25, 14, 39.5, 8.5);
const JOINT = "M18.5 21 A5.5 5.5 0 1 0 29.5 21 A5.5 5.5 0 1 0 18.5 21 Z";
export default {
  name: "pliers", label: "Pliers", group: "Tools", story: "Grips squeeze, jaws snap shut", color: C.base, accent: STEEL.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="armA"><path d="${JAW_A}" fill="${STEEL.base}"/>${solid(GRIP_A, C, 1)}</g>
  <g data-part="armB"><path d="${JAW_B}" fill="${STEEL.base}"/>${solid(GRIP_B, C, 1)}
    <path d="${JOINT}" fill="${STEEL.base}"/><circle cx="24" cy="21" r="1.6" fill="${STEEL.shade}"/></g>
</svg>`,
  glyph: `
  <g data-part="armA"><path d="${JAW_A}"/><path d="${GRIP_A}"/></g>
  <g data-part="armB"><path class="gap" d="${JAW_B}"/><path d="${JAW_B}"/><path class="gap" d="${GRIP_B}"/><path d="${GRIP_B}"/>
    <path class="gap" d="${JOINT}"/><path d="${JOINT}"/><circle class="ko" cx="24" cy="21" r="1.6"/></g>`,
  line: `
  <g data-part="armA"><path class="s ac" d="${JAW_A}"/><path class="s" d="${GRIP_A}"/></g>
  <g data-part="armB"><path class="s ac" d="${JAW_B}"/><path class="s" d="${GRIP_B}"/>
    <path class="s ac" d="${JOINT}"/><circle class="dot dt" cx="24" cy="21" r="1"/></g>`,
  parts: { armA: null, armB: null },
  motion: [
    // Both arms turn about the rivet as levers; they bottom out (jaws shut) at 70 ms -> the click lands there.
    { verb: "press", part: "armA", hinge: P, angle: 9, hold: 220, sfx: "click", sfxAt: 60 },
    { verb: "press", part: "armB", hinge: P, angle: -9, hold: 220, sfx: "none" },
  ],
  pen: { 1: [36.2, 5.6], 3: [32, 5.6] },
};
