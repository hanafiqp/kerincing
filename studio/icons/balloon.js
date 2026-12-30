import { solid } from "./kit.js";
const C = { base: "#FF4F64", shade: "#D42F48", light: "#FFD3D9", string: "#9A5B6C" };
// A party balloon tied off with a knot; the string hangs to the bottom of the grid, where it is held.
const BODY = "M24 4 C31.2 4 36 9.6 36 16.8 C36 24.4 29.8 30.5 24 30.5 C18.2 30.5 12 24.4 12 16.8 C12 9.6 16.8 4 24 4 Z";
const KNOT = "M21.2 33.6 L24 29.6 L26.8 33.6 A1.1 1.1 0 0 1 25.9 35 H22.1 A1.1 1.1 0 0 1 21.2 33.6 Z";
const STRING = "M24 35 C21 37.5 27 40.5 24 44";
// The same wavy string as a filled band, 2 units wide (the glyph layer has no strokes).
const STRING_BAND = "M23 35 C20 37.5 26 40.5 23 44 H25 C28 40.5 22 37.5 25 35 Z";
const SHINE = "M16.5 15 A8 8 0 0 1 20.5 8.5";
export default {
  name: "balloon", label: "Balloon", group: "Celebration", story: "Balloon bobs and sways on its string", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="balloon">
    <path d="${STRING}" fill="none" stroke="${C.string}" stroke-width="1.8" stroke-linecap="round"/>
    <path d="${KNOT}" fill="${C.shade}"/>
    ${solid(BODY, C, 1.5)}
    <path class="hl" d="${SHINE}" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.4" stroke-linecap="round"/>
    <circle class="dt" cx="16.6" cy="19.5" r="1.2" fill="#fff" opacity=".45"/></g>
</svg>`,
  glyph: `
  <g data-part="balloon"><path d="${STRING_BAND}"/><path d="${KNOT}"/><path d="${BODY}"/>
    <ellipse class="ko" cx="18" cy="11.6" rx="1.6" ry="3.4" transform="rotate(35 18 11.6)"/></g>`,
  line: `
  <g data-part="balloon"><path d="${STRING}"/><path class="s" d="${KNOT}"/><path class="s" d="${BODY}"/><path d="${SHINE}"/></g>`,
  parts: { balloon: null },
  motion: [{ verb: "ring", part: "balloon", pivot: [24, 44], style: "swing", amp: 8, cycles: 3, tone: "none", sfx: "squeak" }],
  pen: { 2: [9.2, 6.2] },
};
