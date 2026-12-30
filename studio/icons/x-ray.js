import { solid, gloss } from "./kit.js";
const C = { base: "#6366F1", shade: "#4447C9", light: "#E0E2FF", film: "#2B3566", glow: "#BFE1FF", bone: "#F4F8FF" };
// A wall light box with an x-ray film of one chunky bone. A knob switches the light on.
const FRAME = "M9 5 H39 A4 4 0 0 1 43 9 V40 A4 4 0 0 1 39 44 H9 A4 4 0 0 1 5 40 V9 A4 4 0 0 1 9 5 Z";
const FILM = `x="9.5" y="9" width="29" height="25.5" rx="2"`;
const BONE = "M18 19.5 H30 A3 3 0 1 1 34.66 22 A3 3 0 1 1 30 24.5 H18 A3 3 0 1 1 13.34 22 A3 3 0 1 1 18 19.5 Z";
const TILT = "rotate(-30 24 22)";
export default {
  name: "x-ray", label: "X-ray", group: "Health", story: "Knob clicks, light box flickers on", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRAME, C, 1.5)}
  <rect ${FILM} fill="${C.film}"/>
  <rect data-part="glow" ${FILM} fill="${C.glow}" opacity="0"/>
  <path d="${BONE}" transform="${TILT}" fill="${C.bone}"/>
  <rect class="dt" x="12" y="11.5" width="5" height="1.6" rx=".8" fill="#fff" opacity=".35"/>
  <circle data-part="knob" cx="37" cy="39.5" r="2.4" fill="${C.light}"/>
  <rect class="dt" x="9.5" y="38.7" width="9" height="1.6" rx=".8" fill="${C.shade}"/>
  ${gloss(10, 6.5, 8)}
</svg>`,
  glyph: `
  <path d="${FRAME}"/><rect class="gap" ${FILM}/><rect ${FILM}/>
  <rect data-part="glow" class="lit" ${FILM} opacity="0"/>
  <path class="gap" d="${BONE}" transform="${TILT}"/><path d="${BONE}" transform="${TILT}"/>
  <circle data-part="knob" class="ko" cx="37" cy="39.5" r="2.4"/>`,
  line: `
  <path class="s" d="${FRAME}"/><rect class="s" ${FILM}/>
  <rect data-part="glow" class="lit" ${FILM} opacity="0"/>
  <path class="s lt" d="${BONE}" transform="${TILT}"/>
  <circle data-part="knob" class="s lt" cx="37" cy="39.5" r="2.2"/>`,
  parts: { glow: null, knob: null },
  motion: [{ verb: "light", glow: "glow", press: "knob", flicker: true, hold: 700, tone: "hum" }],
  pen: { 0: [38, 7.4], 1: [9.2, 7.3] },
};
