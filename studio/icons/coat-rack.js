import { solid, gloss } from "./kit.js";
const C = { base: "#D98C45", shade: "#A9652A", light: "#FFF0D6", cloth: "#3F9BEF", clothShade: "#2873C2", scarfShade: "#E2B77E" };
// A wall coat rack: a wooden board with round pegs. A blue coat with two sleeves hangs from the left peg,
// a cream scarf is looped over the right one. Both sway on their pegs, the scarf a beat later.
const BOARD = "M6 5 H42 A2.5 2.5 0 0 1 44.5 7.5 V12 A2.5 2.5 0 0 1 42 14.5 H6 A2.5 2.5 0 0 1 3.5 12 V7.5 A2.5 2.5 0 0 1 6 5 Z";
const COAT = "M12.5 13 H19.5 L24.6 15.8 A4 4 0 0 1 26.2 18.8 L27.3 32 A1.5 1.5 0 0 1 25.9 33.7 L23.5 34 V41.5 A1.5 1.5 0 0 1 22 43 H10 A1.5 1.5 0 0 1 8.5 41.5 V34 L6.1 33.7 A1.5 1.5 0 0 1 4.7 32 L5.8 18.8 A4 4 0 0 1 7.4 15.8 Z";
const SCARF = "M36 11 A4.75 4.75 0 0 1 40.75 15.75 V31 A1 1 0 0 1 39.75 32 H36 V37.5 A1 1 0 0 1 35 38.5 H31.5 A1 1 0 0 1 30.5 37.5 V16.5 A5.5 5.5 0 0 1 36 11 Z";
export default {
  name: "coat-rack", label: "Coat rack", group: "Home & furniture", story: "Coat and scarf sway on their pegs", color: C.base, accent: C.cloth,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOARD, C, 1.2)}${gloss(22, 6.6, 9)}
  <g data-part="coat"><path d="${COAT}" fill="${C.cloth}"/><path d="M12.5 13 H19.5 L16 19.5 Z" fill="${C.clothShade}"/>
    <rect x="15.2" y="19" width="1.6" height="24" fill="${C.clothShade}"/>
    <path class="dt" d="M9.4 24 V33 M22.6 24 V33" stroke="${C.clothShade}" stroke-width="1.6" stroke-linecap="round" fill="none"/></g>
  <g data-part="scarf"><path d="${SCARF}" fill="${C.light}"/><rect x="35.3" y="17" width="1.4" height="15" fill="${C.scarfShade}"/><rect class="dt" x="30.5" y="33" width="5.5" height="2" fill="${C.scarfShade}"/></g>
  <g fill="${C.shade}"><circle cx="16" cy="10" r="2.4"/><circle cx="36" cy="10" r="2.4"/></g>
</svg>`,
  glyph: `
  <path d="${BOARD}"/>
  <g data-part="coat"><path class="gap" d="${COAT}"/><path d="${COAT}"/><path class="ko" d="M12.9 14 H19.1 L17.1 19 V43 H14.9 V19 Z"/></g>
  <g data-part="scarf"><path class="gap" d="${SCARF}"/><path d="${SCARF}"/><rect class="ko" x="35" y="18" width="2" height="14"/></g>`,
  line: `
  <path class="s" d="${BOARD}"/>
  <g data-part="coat"><path class="s ac" d="${COAT}"/><path d="M12.5 13 L16 19 L19.5 13 M16 19 V42.5"/></g>
  <g data-part="scarf"><path class="s lt" d="${SCARF}"/><path d="M36 18 V31.5"/></g>`,
  parts: { coat: null, scarf: null },
  motion: [
    { verb: "ring", part: "coat", pivot: [16, 11], style: "swing", amp: 8, cycles: 3, tone: "none", sfx: "rustle" },
    { verb: "ring", part: "scarf", pivot: [36, 11], style: "swing", amp: 11, cycles: 3, tone: "none", sfx: "none", delay: 110 },
  ],
  pen: { 0: [27.2, 6.8], 1: [17.6, 6.7] },
};
