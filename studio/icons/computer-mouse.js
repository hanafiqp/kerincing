import { solid, gloss } from "./kit.js";
const C = { base: "#4ADBA6", shade: "#22B07E", light: "#D6FAEC", accent: "#38BDF8" };
const BODY = "M24 5 C31.5 5 36 10.5 36 19 V31 C36 39 31 44 24 44 C17 44 12 39 12 31 V19 C12 10.5 16.5 5 24 5 Z";
// Left button: the top-left of the shell, kept just inside the body edge.
const LEFT = "M21 7 C16.5 7.6 13.8 11.5 13.8 19 V20 A2 2 0 0 0 15.8 22 H19 A2 2 0 0 0 21 20 Z";
// Glyph: the whole button area up to the body edge; its gap cuts the seams.
const LEFT_FULL = "M23 5 C16.5 5.3 12 10.5 12 19 V22.5 H23 Z";
const WHEEL = `x="22" y="10.5" width="4" height="8" rx="2"`;
export default {
  name: "computer-mouse", label: "Computer mouse", group: "Office & tech", story: "Left button clicks, wheel rolls", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C)}
  <path class="dt" d="M24 5 V10 M24 19 V23.5 M13 23.5 H35" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
  <g data-part="left"><path d="${LEFT}" fill="${C.base}"/><path data-part="leftGlow" d="${LEFT}" fill="${C.accent}" opacity="0"/></g>
  <rect class="sh" x="21.5" y="10" width="5" height="9.5" rx="2.5" fill="${C.shade}"/>
  <rect data-part="wheel" ${WHEEL} fill="${C.accent}"/>
  ${gloss(27.5, 9, 5)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><rect class="ko dt" x="24" y="21.8" width="12" height="1.4" rx=".7"/>
  <g data-part="left"><path class="gap" d="${LEFT_FULL}"/><path d="${LEFT_FULL}"/><path data-part="leftGlow" class="lit" d="${LEFT}" opacity="0"/></g>
  <g data-part="wheel"><rect class="gap" ${WHEEL}/><rect ${WHEEL}/></g>`,
  line: `
  <path class="s" d="${BODY}"/><path d="M24 23 H35.6"/>
  <g data-part="left"><path d="M24 20.5 V23 H12.4"/><path data-part="leftGlow" class="lit" d="${LEFT}" opacity="0"/></g>
  <rect data-part="wheel" class="s lt" ${WHEEL}/>`,
  parts: { left: null, leftGlow: "left", wheel: null },
  motion: [
    { verb: "press", sfx: "typing", part: "left", depth: 1.2, glow: "leftGlow" },
    { verb: "slide", part: "wheel", by: [0, 1.5], hold: 120, material: "switch", delay: 420 },
  ],
  pen: { 0: [10.4, 7.3], 4: "M24 11.8 L24 17.2" },
};
