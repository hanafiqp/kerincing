import { solid } from "./kit.js";
const C = { base: "#4C8DFF", shade: "#2D68D6", light: "#D5E5FF", flap: "#6EA3FF", inner: "#3B7BEE" };
const BACK = "M6 15 H42 V35 A3 3 0 0 1 39 38 H9 A3 3 0 0 1 6 35 Z";
const POCKET = "M6 16 L21.9 26.9 A3.6 3.6 0 0 0 26.1 26.9 L42 16 V35 A3 3 0 0 1 39 38 H9 A3 3 0 0 1 6 35 Z";
const FLAP = "M6 15 H42 L26.3 26.6 A3.6 3.6 0 0 1 21.7 26.6 Z";
// Rounder copies for glyph/line: soft top corners, and the pocket's V on the flap's V (one line, not two).
const BACK_R = "M9 15 H39 A3 3 0 0 1 42 18 V35 A3 3 0 0 1 39 38 H9 A3 3 0 0 1 6 35 V18 A3 3 0 0 1 9 15 Z";
const FLAP_R = "M9 15 H39 Q42 15 40 16.48 L26.3 26.6 A3.6 3.6 0 0 1 21.7 26.6 L8 16.48 Q6 15 9 15 Z";
const POCKET_R = "M6 18 Q6 15.5 8 16.48 L21.7 26.6 A3.6 3.6 0 0 0 26.3 26.6 L40 16.48 Q42 15.5 42 18 V35 A3 3 0 0 1 39 38 H9 A3 3 0 0 1 6 35 Z";
export default {
  name: "envelope", label: "Envelope", group: "Office & tech", story: "Flap folds back, letter slides up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BACK}" fill="${C.shade}"/>
  <path data-part="flapBack" d="${FLAP}" fill="${C.inner}" opacity="0"/>
  <g data-part="letter"><rect x="11" y="17" width="26" height="16" rx="2" fill="#fff"/>
    <rect class="dt" x="15" y="21" width="14" height="2" rx="1" fill="${C.light}"/><rect class="dt" x="15" y="25" width="10" height="2" rx="1" fill="${C.light}"/></g>
  ${solid(POCKET, C, 1.6)}
  <g data-part="flap"><path class="sh" d="${FLAP}" fill="${C.shade}" transform="translate(0 1.4)"/><path d="${FLAP}" fill="${C.flap}"/></g>
</svg>`,
  glyph: `
  <path d="${BACK_R}"/>
  <g data-part="flapBack" opacity="0"><path class="gap" d="${FLAP_R}"/><path d="${FLAP_R}"/></g>
  <g data-part="letter"><rect class="gap" x="11" y="17" width="26" height="16" rx="3"/><rect x="11" y="17" width="26" height="16" rx="3"/>
    <rect class="ko dt" x="15" y="20.5" width="14" height="2.4" rx="1.2"/><rect class="ko dt" x="15" y="25" width="9" height="2.4" rx="1.2"/></g>
  <path class="gap" d="${POCKET_R}"/><path d="${POCKET_R}"/>
  <g data-part="flap"><path class="gap" d="M8 16.48 L21.7 26.6 A3.6 3.6 0 0 0 26.3 26.6 L40 16.48"/><path d="${FLAP_R}"/></g>`,
  line: `
  <path class="s" d="${BACK_R}"/>
  <path data-part="flapBack" class="s" d="${FLAP_R}" opacity="0"/>
  <g data-part="letter"><rect class="s lt" x="11" y="17" width="26" height="16" rx="3"/><path class="dt" d="M15.5 21.5 H28.5 M15.5 25.5 H23"/></g>
  <path class="s" d="${POCKET_R}"/>
  <g data-part="flap"><path class="s" d="${FLAP_R}"/></g>`,
  parts: { flapBack: null, letter: null, flap: null },
  motion: [{ verb: "open", part: "flap", hinge: [24, 15], mode: "fold", fold: -0.8, back: "flapBack", reveal: "letter", revealBy: -10, hold: 260, material: "paper" }],
  pen: { 0: [38.7, 6.4], 4: [49.7, 6.4] },
};
