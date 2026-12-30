import { solid, gloss } from "./kit.js";
const C = { base: "#F2C14E", shade: "#C99A22", light: "#FFF0C4", twine: "#D9603B" };
// Square hay bale, front and a little of the top: a tuft of loose straw on top, single straws poking out of the sides,
// two bands of baling twine hold it. The bale bounces twice and the straw rustles.
const TOP = "M10.5 11 H20 L16.2 5.6 L22.4 8.2 L23.2 3.2 L26 7.6 L31.2 4.4 L28.6 11 H37.5 A2 2 0 0 1 39.2 12 L42 19 H6 L8.8 12 A2 2 0 0 1 10.5 11 Z";
const FRONT = "M6 19 H42 V25.5 L45.6 26.6 L42 29.2 V39.5 A2.5 2.5 0 0 1 39.5 42 H8.5 A2.5 2.5 0 0 1 6 39.5 V37.2 L2.4 35.8 L6 33.4 Z";
const TWINE = "M14.4 12 L13.5 19 V41 M33.6 12 L34.5 19 V41";
const STRAWS = "M19.5 25.5 L25 24 M23.5 31 L29 32 M19 37.5 L24 36.5";
export default {
  name: "hay-bale", label: "Hay bale", group: "Pets & farm", story: "Hay bale bounces twice, straw rustles", color: C.base, accent: C.twine,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bale">
    ${solid(FRONT, C, 1.2)}
    <path d="${TOP}" fill="${C.light}"/>
    <path d="${STRAWS}" fill="none" stroke="${C.shade}" stroke-width="2" stroke-linecap="round"/>
    <path class="dt" d="M8.5 25 L10.5 24.4 M8.5 30 L10.5 30.6 M37.5 33 L39.5 32.4 M37.5 37.5 L39.5 38 M28.5 26 L30.5 26.4" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="${TWINE}" fill="none" stroke="${C.twine}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
    ${gloss(20, 14, 7)}</g>
</svg>`,
  glyph: `
  <g data-part="bale"><path d="${FRONT}"/><path class="gap" d="${TOP}"/><path d="${TOP}"/>
    <path class="ko" d="M12.3 21.5 H14.7 V42 H12.3 Z M33.3 21.5 H35.7 V42 H33.3 Z"/>
    <path class="ko" d="M19.2 24.8 L25 23.2 L25.5 25.2 L19.7 26.8 Z M23.2 30 L29.2 31.1 L28.8 33.1 L22.8 32 Z M18.8 36.6 L24.4 35.5 L24.8 37.5 L19.2 38.6 Z"/></g>`,
  line: `
  <g data-part="bale"><path class="s" d="${FRONT}"/><path class="s lt" d="${TOP}"/>
    <path class="liq" d="M13.5 21 V40 M34.5 21 V40"/><path d="${STRAWS}"/></g>`,
  parts: { bale: null },
  face: { part: "bale", x: 24, y: 29, s: 1.2 },
  motion: [
    { verb: "pop", sfx: "rustle", part: "bale", scale: 1.08, beats: 2, gap: 120, origin: "50% 100%" },
  ],
  pen: { 0: [52.4, 7.4] },
};
