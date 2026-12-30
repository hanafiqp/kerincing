import { solid } from "./kit.js";
const C = { base: "#56697D", shade: "#3D4D5E", light: "#E3E9EF", glow: "#FFC94D", well: "#2C3845" };
// Wall plate with a name tag and one big round button; sound rings out on both sides.
const PLATE = "M19 4 H29 A6 6 0 0 1 35 10 V38 A6 6 0 0 1 29 44 H19 A6 6 0 0 1 13 38 V10 A6 6 0 0 1 19 4 Z";
const BELL = "M24 24.5 C21.8 24.5 21 26 21 28 V30 H27 V28 C27 26 26.2 24.5 24 24.5 Z";
// Line layer (fun): a wider plate and a slimmer name tag. The slate body color has dark anti-aliased edges,
// so this icon needs fewer outlines than most to read as its color. Waves sit 1.5 further out to clear the plate.
const PLATE_L = "M18 4 H30 A7 7 0 0 1 37 11 V37 A7 7 0 0 1 30 44 H18 A7 7 0 0 1 11 37 V11 A7 7 0 0 1 18 4 Z";
export default {
  name: "doorbell", label: "Doorbell", group: "Leisure", story: "Button pressed, it lights and dings", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="waves" opacity="0" fill="none" stroke="${C.base}" stroke-width="2.4" stroke-linecap="round">
    <path d="M9.5 23.5 A8 8 0 0 0 9.5 32.5"/><path d="M5.5 22 A9 9 0 0 0 5.5 34"/>
    <path d="M38.5 23.5 A8 8 0 0 1 38.5 32.5"/><path d="M42.5 22 A9 9 0 0 1 42.5 34"/></g>
  ${solid(PLATE, C, 1.5)}
  <rect x="18" y="9" width="12" height="5" rx="1.5" fill="${C.light}"/>
  <rect class="dt" x="20" y="10.8" width="8" height="1.4" rx=".7" fill="${C.base}" opacity=".5"/>
  <circle class="sh" cx="24" cy="29.5" r="7.5" fill="${C.well}"/>
  <g data-part="button">
    <circle cx="24" cy="28" r="7.5" fill="${C.light}"/>
    <circle data-part="btnGlow" cx="24" cy="28" r="7.5" fill="${C.glow}" opacity="0"/>
    <path d="${BELL}" fill="${C.base}"/><circle class="dt" cx="24" cy="31" r="1.1" fill="${C.base}"/></g>
</svg>`,
  glyph: `
  <g data-part="waves" opacity="0">
    <path d="M9.5 23.5 A8 8 0 0 0 9.5 32.5 L11.7 32.5 A8 8 0 0 1 11.7 23.5 Z"/><path d="M5.5 22 A9 9 0 0 0 5.5 34 L7.7 34 A9 9 0 0 1 7.7 22 Z"/>
    <path d="M38.5 23.5 A8 8 0 0 1 38.5 32.5 L36.3 32.5 A8 8 0 0 0 36.3 23.5 Z"/><path d="M42.5 22 A9 9 0 0 1 42.5 34 L40.3 34 A9 9 0 0 0 40.3 22 Z"/></g>
  <path d="${PLATE}"/>
  <rect class="ko" x="18" y="9" width="12" height="5" rx="1.5"/>
  <g data-part="button">
    <circle class="gap" cx="24" cy="28" r="7.5"/><circle cx="24" cy="28" r="7.5"/><path class="ko" d="${BELL}"/>
    <g data-part="btnGlow" opacity="0"><circle class="lit" cx="24" cy="28" r="6"/><path d="${BELL}"/></g></g>`,
  line: `
  <g data-part="waves" opacity="0"><path d="M8 23.5 A8 8 0 0 0 8 32.5 M4 22 A9 9 0 0 0 4 34 M40 23.5 A8 8 0 0 1 40 32.5 M44 22 A9 9 0 0 1 44 34"/></g>
  <path class="s" d="${PLATE_L}"/>
  <rect class="s lt" x="18" y="9.5" width="12" height="4.5" rx="2"/>
  <g data-part="button">
    <circle class="s lt" cx="24" cy="28" r="7.5"/>
    <circle data-part="btnGlow" class="lit" cx="24" cy="28" r="6" opacity="0"/>
    <path class="s" d="${BELL}"/></g>`,
  parts: { waves: null, button: null, btnGlow: "button" },
  motion: [
    { verb: "press", part: "button", depth: 1.5, ding: 1318 },
    { verb: "light", glow: "btnGlow", rays: "waves", hold: 600, tone: "none", delay: 70 },
  ],
  pen: { 1: [24.8, 7.4], 2: "M28.7 11.75 L19.3 11.75" },
};
