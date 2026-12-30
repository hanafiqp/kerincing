import { solid, gloss } from "./kit.js";
const C = { base: "#F0507A", shade: "#C9305A", light: "#FFE0E8", metal: "#A9B2C3", tyre: "#3A3F4B" };
// Cabin trolley case: hard shell on two wheels, a telescoping handle that clicks up out of the top.
const BODY = "M14.5 16 H33.5 A4 4 0 0 1 37.5 20 V35 A4 4 0 0 1 33.5 39 H14.5 A4 4 0 0 1 10.5 35 V20 A4 4 0 0 1 14.5 16 Z";
const GRIP = "M18 8.5 H30 A2.5 2.5 0 0 1 32.5 11 V13.5 H15.5 V11 A2.5 2.5 0 0 1 18 8.5 Z";
const LABEL = "M18 23 H30 A1.5 1.5 0 0 1 31.5 24.5 V28.5 A1.5 1.5 0 0 1 30 30 H18 A1.5 1.5 0 0 1 16.5 28.5 V24.5 A1.5 1.5 0 0 1 18 23 Z";
export default {
  name: "carry-on", label: "Carry-on", group: "Airport", story: "Handle clicks up, then tucks away", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="handle">
    <rect x="17.5" y="12" width="2" height="12" fill="${C.metal}"/><rect x="28.5" y="12" width="2" height="12" fill="${C.metal}"/>
    <path d="${GRIP}" fill="${C.tyre}"/></g>
  <circle cx="16" cy="41.4" r="2.6" fill="${C.tyre}"/><circle cx="32" cy="41.4" r="2.6" fill="${C.tyre}"/>
  ${solid(BODY, C, 1.4)}
  <rect class="dt" x="14" y="19" width="1.6" height="17" rx=".8" fill="${C.shade}"/><rect class="dt" x="32.4" y="19" width="1.6" height="17" rx=".8" fill="${C.shade}"/>
  <path d="${LABEL}" fill="${C.light}"/>
  ${gloss(15, 18, 10)}
</svg>`,
  glyph: `
  <g data-part="handle"><rect x="17.5" y="12" width="2.2" height="12"/><rect x="28.3" y="12" width="2.2" height="12"/><path d="${GRIP}"/></g>
  <circle cx="16" cy="41.4" r="2.6"/><circle cx="32" cy="41.4" r="2.6"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <path class="ko" d="${LABEL}"/>`,
  line: `
  <g data-part="handle"><path d="M18.5 13.5 V16.5 M29.5 13.5 V16.5"/><path class="s" d="${GRIP}"/></g>
  <circle class="s" cx="16" cy="41.4" r="2.4"/><circle class="s" cx="32" cy="41.4" r="2.4"/>
  <path class="s" d="${BODY}"/>
  <path class="s lt" d="${LABEL}"/>`,
  parts: { handle: null },
  motion: [{ verb: "slide", part: "handle", by: [0, -6], hold: 480, material: "switch" }],
  pen: { 1: "M31.2 11 L16.8 11", 4: [26.6, 6.7] },
};
