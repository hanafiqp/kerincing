import { solid } from "./kit.js";
const C = { base: "#2F9BFF", shade: "#1A74D1", light: "#DDF0FF", grip: "#FFB020", gripShade: "#D98A00" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const CX = 19, CY = 19;
const RIM = disc(CX, CY, 13), LENS = disc(CX, CY, 9);
// Handle: a rounded bar at 45 degrees, its top end tucked under the rim.
const HANDLE = "M24.53 29.47 L38.53 43.47 A3.5 3.5 0 0 0 43.47 38.53 L29.47 24.53 A3.5 3.5 0 0 0 24.53 29.47 Z";
// A four-point sparkle on the glass.
const SPARK = "M14.5 10.5 Q15.2 14.3 19 15 Q15.2 15.7 14.5 19.5 Q13.8 15.7 10 15 Q13.8 14.3 14.5 10.5 Z";
export default {
  name: "search", label: "Search", group: "Interface", story: "Magnifier swings round, glass glints", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="glass">
    ${solid(HANDLE, { base: C.grip, shade: C.gripShade }, 1.4)}
    <path class="dt" d="M34 34 L37 37" fill="none" stroke="${C.gripShade}" stroke-width="1.6" stroke-linecap="round"/>
    <path class="sh" d="${RIM} ${LENS}" fill-rule="evenodd" fill="${C.shade}" transform="translate(0 1.6)"/>
    <path d="${RIM} ${LENS}" fill-rule="evenodd" fill="${C.base}"/>
    <path d="${LENS}" fill="${C.light}"/>
    <path class="hl" d="M11.5 16 A8 8 0 0 1 16 11" fill="none" stroke="#fff" stroke-opacity=".7" stroke-width="1.8" stroke-linecap="round"/>
    <path data-part="glint" d="${SPARK}" fill="#fff" opacity="0"/></g>
</svg>`,
  glyph: `
  <g data-part="glass"><path d="${HANDLE}"/>
    <path class="gap" d="${RIM}"/><path d="${RIM}"/><path class="ko" d="${LENS}"/>
    <path data-part="glint" d="${SPARK}" opacity="0"/></g>`,
  line: `
  <g data-part="glass"><path class="s" d="${HANDLE}"/>
    <path class="s" d="${RIM}"/><path class="s lt" d="${LENS}"/>
    <path class="dt" d="M13 18 A6 6 0 0 1 16 13.4"/>
    <path data-part="glint" d="M14.5 11 V19 M10.5 15 H18.5" opacity="0"/></g>`,
  parts: { glass: null, glint: "glass" },
  motion: [
    { verb: "ring", sfx: "look", part: "glass", pivot: [41, 41], style: "swing", amp: 9, cycles: 2, tone: "none" },
    { verb: "light", sfx: "none", glow: "glint", hold: 360, tone: "ping", delay: 520 },
  ],
  pen: { 0: "M42.4 42.4 L25.6 25.6", 1: [45.2, 6.1], 2: 0 },
};
