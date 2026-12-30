import { solid, gloss } from "./kit.js";
const C = { base: "#F2524F", shade: "#C2312F", light: "#FFD2CC", band: "#FFC94D", bandShade: "#D99A1A" };
// Pillbox cap, seen a little from above: flat oval top, straight sides, gold band, chin strap hanging below.
const BODY = "M6 16 V30 A18 5 0 0 0 42 30 V16 Z";
const TOP = "M6 16 A18 5 0 0 1 42 16 A18 5 0 0 1 6 16 Z";
const BAND = "M6 26 A18 5 0 0 0 42 26 V30 A18 5 0 0 1 6 30 Z";
const STRAP = "M9 33 C11 39 17 41.5 24 41.5 C31 41.5 37 39 39 33";
export default {
  name: "bellhop-cap", label: "Bellhop cap", group: "Concierge", story: "Cap tips up to say hello", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="cap">
    <path d="${STRAP}" fill="none" stroke="${C.bandShade}" stroke-width="2.4" stroke-linecap="round"/>
    ${solid(BODY, C, 1.5)}
    <path d="${BAND}" fill="${C.band}"/>
    <path d="${TOP}" fill="${C.shade}"/>
    <circle cx="24" cy="30.5" r="2.6" fill="${C.light}"/>
    <rect class="dt" x="11" y="20" width="1.8" height="5" rx=".9" fill="#fff" opacity=".35"/>
    ${gloss(16, 17.5, 10)}</g>
</svg>`,
  glyph: `
  <g data-part="cap">
    <path d="M8.1 32.6 A1.2 1.2 0 0 1 10.4 32 C12.2 37.5 17.6 40.3 24 40.3 C30.4 40.3 35.8 37.5 37.6 32 A1.2 1.2 0 0 1 39.9 32.6 C37.9 39.4 31.6 42.7 24 42.7 C16.4 42.7 10.1 39.4 8.1 32.6 Z"/>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <path class="ko" d="M6 25.5 A18 5 0 0 0 42 25.5 V27 A18 5 0 0 1 6 27 Z"/>
    <path class="ko" d="M9 16 A15 3 0 0 1 39 16 A15 3 0 0 1 9 16 Z"/>
    <circle class="ko" cx="24" cy="31" r="2.2"/></g>`,
  line: `
  <g data-part="cap">
    <path d="${STRAP}"/>
    <path class="s" d="${BODY}"/>
    <path class="s lt" d="${BAND}"/>
    <path class="s" d="${TOP}"/>
    <circle class="dot" cx="24" cy="31.5" r="1.4"/></g>`,
  parts: { cap: null },
  motion: [{ verb: "open", sfx: "swoosh", part: "cap", hinge: [42, 30], angle: -20, lift: [0, -3], hold: 380, material: "soft" }],
  pen: { 3: [23.6, 5.9] },
};
