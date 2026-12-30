import { solid, gloss } from "./kit.js";
const C = { base: "#4C8DFF", shade: "#2D68D6", light: "#DCE8FF", accent: "#FFB020", accentShade: "#D98C00" };
// Envelope with a round forward-arrow badge on its corner; the letter zips forward.
const ENV = "M7 9 H35 A3 3 0 0 1 38 12 V31 A3 3 0 0 1 35 34 H7 A3 3 0 0 1 4 31 V12 A3 3 0 0 1 7 9 Z";
const FLAP = "M5.6 11.2 L19.2 21.2 A3 3 0 0 0 22.8 21.2 L36.4 11.2";
const FLAP_BAND = "M5.6 11.2 L19.2 21.2 A3 3 0 0 0 22.8 21.2 L36.4 11.2 L36.4 13.8 L23.7 23.2 A4.5 4.5 0 0 1 18.3 23.2 L5.6 13.8 Z";
const ARROW = "M28.5 31.6 H33 V28.6 A.8 .8 0 0 1 34.3 28 L39.4 32.4 A.8 .8 0 0 1 39.4 33.6 L34.3 38 A.8 .8 0 0 1 33 37.4 V34.4 H28.5 A1.4 1.4 0 0 1 28.5 31.6 Z";
export default {
  name: "forward-mail", label: "Forward mail", group: "Communication", story: "Letter zips forward, arrow badge pops", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="mail">${solid(ENV, C, 1.8)}
    <path d="${FLAP_BAND}" fill="${C.shade}"/>
    ${gloss(8, 12.5, 6)}
    <g data-part="badge">${solid("M34 24 A9 9 0 1 1 34 42 A9 9 0 1 1 34 24 Z", { base: C.accent, shade: C.accentShade }, 1.2)}
      <path d="${ARROW}" fill="${C.light}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="mail"><path d="${ENV}"/>
    <path class="ko" d="${FLAP_BAND}"/>
    <g data-part="badge"><circle class="gap" cx="34" cy="33" r="9"/><circle cx="34" cy="33" r="9"/><path class="ko" d="${ARROW}"/></g></g>`,
  line: `
  <g data-part="mail"><path class="s" d="${ENV}"/><path d="${FLAP}"/>
    <g data-part="badge"><circle class="s ac" cx="34" cy="33" r="9"/><path class="s lt" d="${ARROW}"/></g></g>`,
  parts: { mail: null, badge: "mail" },
  motion: [
    { verb: "slide", sfx: "swoosh", part: "mail", by: [4, -1], hold: 240, material: "whoosh" },
    { verb: "pop", part: "badge", scale: 1.3, delay: 420 },
  ],
  pen: { 0: [14, 7.4], 3: "M28.41 33 L38.16 33 M34.01 37.86 L38.16 33 L34.01 28.14" },
};
