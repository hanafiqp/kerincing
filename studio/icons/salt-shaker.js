import { solid, gloss } from "./kit.js";
const C = { base: "#A45BD8", shade: "#7837AB", light: "#EAD7F8", glass: "#DCCBF0", glassShade: "#B49BD6", salt: "#FFFFFF", grain: "#9C86B8" };
const BODY = "M19 17 H29 A4 4 0 0 1 33 21 V39 A4 4 0 0 1 29 43 H19 A4 4 0 0 1 15 39 V21 A4 4 0 0 1 19 17 Z";
// The salt shares the glass walls, so its top edge reads as the level line.
const SALT = "M15 30 H33 V39 A4 4 0 0 1 29 43 H19 A4 4 0 0 1 15 39 Z";
const CAP = "M14 18.5 V14 C14 9.5 18.5 7 24 7 C29.5 7 34 9.5 34 14 V18.5 Z";
const hole = (x, y) => `<circle class="dt" cx="${x}" cy="${y}" r="1" fill="${C.shade}"/>`;
export default {
  name: "salt-shaker", label: "Salt shaker", group: "Food & drink", story: "Tips over, salt sprinkles down", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="grains" d="M34 33 V43" fill="none" stroke="${C.grain}" stroke-width="2.2" stroke-linecap="round" stroke-dasharray=".1 3.2" opacity="0"/>
  <g data-part="shaker">
    ${solid(BODY, { base: C.glass, shade: C.glassShade }, 1.6)}
    <path d="${SALT}" fill="${C.salt}"/>
    <rect class="hl" x="17.5" y="21" width="1.8" height="6" rx=".9" fill="#fff" opacity=".8"/>
    ${solid(CAP, C, 1.4)}
    ${hole(20, 11.5)}${hole(24, 10.2)}${hole(28, 11.5)}
    ${gloss(17, 14.5, 6)}</g>
</svg>`,
  glyph: `
  <g data-part="grains" opacity="0"><circle cx="34" cy="33" r="1.1"/><circle cx="34" cy="36.2" r="1.1"/><circle cx="34" cy="39.4" r="1.1"/><circle cx="34" cy="42.6" r="1.1"/></g>
  <g data-part="shaker">
    <path d="${BODY}"/>
    <rect class="ko" x="17.5" y="21" width="13" height="9" rx="1.5"/>
    <path class="gap" d="${CAP}"/><path d="${CAP}"/>
    <circle class="ko dt" cx="20" cy="11.5" r="1"/><circle class="ko dt" cx="24" cy="10.2" r="1"/><circle class="ko dt" cx="28" cy="11.5" r="1"/></g>`,
  line: `
  <g data-part="grains" opacity="0"><circle class="dot" cx="34" cy="33" r="1"/><circle class="dot" cx="34" cy="36.2" r="1"/><circle class="dot" cx="34" cy="39.4" r="1"/><circle class="dot" cx="34" cy="42.6" r="1"/></g>
  <g data-part="shaker">
    <path class="s lt" d="${BODY}"/>
    <path d="M15 30 H33"/>
    <path class="s" d="${CAP}"/>
    <circle class="dot dt" cx="20" cy="11.5" r="1"/><circle class="dot dt" cx="24" cy="10.2" r="1"/><circle class="dot dt" cx="28" cy="11.5" r="1"/></g>`,
  parts: { grains: null, shaker: null },
  motion: [{ verb: "pour", part: "shaker", pivot: [24, 22], angle: 135, hold: 900, stream: "grains" }],
};
