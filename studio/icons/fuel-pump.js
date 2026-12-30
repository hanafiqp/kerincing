import { solid, gloss } from "./kit.js";
const C = { base: "#2DBE6C", shade: "#1E9452", light: "#C8F0D6", hose: "#2F3A45", glow: "#7CFFB0" };
const BODY = "M9 6 H25 A3 3 0 0 1 28 9 V39 H28.5 A1.5 1.5 0 0 1 30 40.5 V42.5 A1.5 1.5 0 0 1 28.5 44 H5.5 A1.5 1.5 0 0 1 4 42.5 V40.5 A1.5 1.5 0 0 1 5.5 39 H6 V9 A3 3 0 0 1 9 6 Z";
// Nozzle hangs on the right; the spout points back toward the pump, 3 units clear of it.
const NOZZLE = "M33 13.5 H40.5 A2.5 2.5 0 0 1 43 16 V25 A2.5 2.5 0 0 1 40.5 27.5 H38.5 A2.5 2.5 0 0 1 36 25 V17.5 H33 A2 2 0 0 1 33 13.5 Z";
const HOSE_FILL = "M40.9 27 V31 A6.4 6.4 0 0 1 34.5 37.4 H22 V34.6 H34.5 A3.6 3.6 0 0 0 38.1 31 V27 Z";
// Rounder outline for the glyph/line layers: pill-shaped plinth.
const BODY_R = "M9 6 H25 A3 3 0 0 1 28 9 V39 A2.5 2.5 0 0 1 30.5 41.5 A2.5 2.5 0 0 1 28 44 H6.5 A2.5 2.5 0 0 1 4 41.5 A2.5 2.5 0 0 1 6.5 39 H6 V9 A3 3 0 0 1 9 6 Z";
export default {
  name: "fuel-pump", label: "Fuel pump", group: "Transport", story: "Nozzle lifts, the meter lights up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="nozzle">
    <path d="M39.5 27 V33 C39.5 38.5 34 38.5 30 36.5 L22 36.5" fill="none" stroke="${C.hose}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    <path d="${NOZZLE}" fill="${C.hose}"/>
    <rect class="dt" x="37.5" y="19" width="4" height="1.6" rx=".8" fill="${C.light}"/></g>
  ${solid(BODY, C, 1.5)}
  <rect x="10" y="10" width="14" height="9" rx="1.6" fill="${C.light}"/>
  <rect data-part="screen" x="10" y="10" width="14" height="9" rx="1.6" fill="${C.glow}" opacity="0"/>
  <rect class="dt" x="12.5" y="12.5" width="7" height="1.6" rx=".8" fill="${C.shade}"/>
  <rect class="dt" x="12.5" y="15.5" width="9" height="1.6" rx=".8" fill="${C.shade}" opacity=".6"/>
  <rect class="dt" x="10" y="24" width="14" height="5" rx="1.6" fill="${C.shade}"/>
  ${gloss(8.5, 31.5, 8)}
</svg>`,
  glyph: `
  <g data-part="nozzle"><path d="${HOSE_FILL}"/><path d="${NOZZLE}"/><rect class="ko dt" x="37.5" y="19" width="4" height="1.6" rx=".8"/></g>
  <path d="${BODY_R}"/>
  <rect class="ko" x="10" y="10" width="14" height="9" rx="3"/>
  <rect data-part="screen" x="12.5" y="12.5" width="9" height="4" rx="1" opacity="0"/>
  <rect class="ko dt" x="10" y="24" width="14" height="5" rx="1.6"/>`,
  line: `
  <g data-part="nozzle"><path d="M39.5 27 V31 A5 5 0 0 1 34.5 36 H22"/><path class="s" d="${NOZZLE}"/></g>
  <path class="s" d="${BODY_R}"/>
  <rect class="s lt" x="10" y="10" width="14" height="9" rx="3"/>
  <rect data-part="screen" class="lit" x="13" y="13" width="8" height="3" rx="1.5" opacity="0"/>
  <path class="dt" d="M11 26.5 H23"/>`,
  parts: { nozzle: null, screen: null },
  motion: [
    { verb: "slide", sfx: "engine", part: "nozzle", by: [0, -5], hold: 750, material: "drawer" },
    { verb: "light", glow: "screen", hold: 450, tone: "hum", delay: 300 },
  ],
  pen: { 2: [33.8, 7.4] },
};
