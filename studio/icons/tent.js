import { solid } from "./kit.js";
const C = { base: "#3AA857", shade: "#23803C", light: "#BDEBC8", door: "#1E4D2B", glow: "#FFC85A", flap: "#5CC377" };
const TENT = "M22.3 7.6 A2 2 0 0 1 25.7 7.6 L43.7 38.4 A2 2 0 0 1 42 41.4 H6 A2 2 0 0 1 4.3 38.4 Z";
const DOOR = "M24 17 L34 41.4 H14 Z";
export default {
  name: "tent", label: "Tent", group: "Travel", story: "Door flaps part, warm light inside", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="dt" d="M24 7 V3.5" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/>
  ${solid(TENT, C, 1.5)}
  <path class="dt" d="M2.5 43.5 H45.5" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
  <path class="hl" d="M21 12 L12 27.5" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>
  <path d="${DOOR}" fill="${C.door}"/>
  <path data-part="glow" d="${DOOR}" fill="${C.glow}" opacity="0"/>
  <path data-part="flapL" d="M24 17 V41.4 H14 Z" fill="${C.flap}"/>
  <path data-part="flapR" d="M24 17 L34 41.4 H24 Z" fill="${C.flap}"/>
</svg>`,
  glyph: `
  <rect class="dt" x="23.1" y="3" width="1.8" height="4.5" rx=".9"/>
  <path d="${TENT}"/>
  <rect class="dt" x="2.5" y="42.8" width="43" height="1.6" rx=".8"/>
  <path class="ko" d="${DOOR}"/>
  <circle data-part="glow" cx="24" cy="35" r="2.6" opacity="0"/>
  <g data-part="flapL"><path class="gap" d="M24 17 V41.4 H14 Z"/><path d="M24 17 V41.4 H14 Z"/></g>
  <g data-part="flapR"><path class="gap" d="M24 17 L34 41.4 H24 Z"/><path d="M24 17 L34 41.4 H24 Z"/></g>`,
  line: `
  <path class="dt" d="M24 6.5 V3.5"/>
  <path class="s" d="${TENT}"/>
  <path class="s lt" d="${DOOR}"/>
  <circle data-part="glow" class="lit" cx="24" cy="35" r="2.2" opacity="0"/>
  <path data-part="flapL" class="s" d="M24 17 V41.4 H14 Z"/>
  <path data-part="flapR" class="s" d="M24 17 L34 41.4 H24 Z"/>`,
  glass: { filled: true },
  parts: { glow: null, flapL: null, flapR: null },
  motion: [
    { verb: "open", part: "flapL", hinge: [14, 34], mode: "fold", axis: "x", fold: 0.15, hold: 800, material: "soft" },
    { verb: "open", part: "flapR", hinge: [34, 34], mode: "fold", axis: "x", fold: 0.15, hold: 800, material: "soft" },
    { verb: "light", glow: "glow", hold: 450, tone: "hum", delay: 160 },
  ],
  pen: { 1: [13.4, 7.4] },
};
