import { solid, gloss } from "./kit.js";
const C = { base: "#FFC226", shade: "#D99A00", light: "#FFF1C2" };
const STEEL = { base: "#B4C3D8", shade: "#8798B0" };
// Tape measure: rounded case with a hub, the tape blade pokes out at the bottom right with its hook.
// The blade runs back inside the case (drawn behind it), so sliding it out shows more tape.
const CASE = "M11 9 H25 A7 7 0 0 1 32 16 V30 A7 7 0 0 1 25 37 H11 A7 7 0 0 1 4 30 V16 A7 7 0 0 1 11 9 Z";
const BLADE = "M22 31.5 H39.5 V36 H22 Z";
const HOOK = "M39 30 H40.5 A1.5 1.5 0 0 1 42 31.5 V37.5 A1.5 1.5 0 0 1 40.5 39 H39 Z";
const LOCK = "M14 10 V7.5 A1.5 1.5 0 0 1 15.5 6 H20.5 A1.5 1.5 0 0 1 22 7.5 V10 Z";
export default {
  name: "tape-measure", label: "Tape measure", group: "Tools", story: "Tape zips out, lock clicks, snaps back", color: C.base, accent: STEEL.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tape"><path d="${BLADE}" fill="${C.light}"/>
    <rect class="dt" x="34" y="31.5" width="1" height="2.5" fill="${C.shade}"/><rect class="dt" x="37" y="31.5" width="1" height="1.6" fill="${C.shade}"/>
    <path d="${HOOK}" fill="${STEEL.base}"/></g>
  <path data-part="lock" d="${LOCK}" fill="${C.shade}"/>
  ${solid(CASE, C, 1.6)}${gloss(10, 11.5, 10)}
  <circle cx="18" cy="23" r="5.5" fill="${C.light}"/><circle class="dt" cx="18" cy="23" r="1.8" fill="${C.shade}"/>
</svg>`,
  glyph: `
  <g data-part="tape"><path d="${BLADE}"/><path d="${HOOK}"/></g>
  <path data-part="lock" d="${LOCK}"/>
  <path class="gap" d="${CASE}"/><path d="${CASE}"/><circle class="ko" cx="18" cy="23" r="5.5"/>`,
  line: `
  <g data-part="tape"><path class="s lt" d="${BLADE}"/><path class="dt" d="M35 32 V34"/><path class="s ac" d="${HOOK}"/></g>
  <path data-part="lock" class="s lt" d="${LOCK}"/>
  <path class="s" d="${CASE}"/><circle class="s lt" cx="18" cy="23" r="5.5"/><circle class="dot dt" cx="18" cy="23" r="1"/>`,
  parts: { tape: null, lock: null },
  motion: [
    // Blade zips out 6 units (300 ms), held, starts back at 600 ms with the zip whirr.
    { verb: "slide", part: "tape", by: [6, 0], material: "zip", hold: 300 },
    // The thumb presses the lock to release it: bottoms out at 530 + 70 = 600 ms, the moment the tape snaps back.
    { verb: "press", part: "lock", depth: 1.5, delay: 530 },
  ],
  pen: { 0: "M23.3 33.75 L38.2 33.75", 2: "M40.5 31.3 L40.5 37.7", 3: "M15.3 8 L20.7 8", 4: [26, 7] },
};
