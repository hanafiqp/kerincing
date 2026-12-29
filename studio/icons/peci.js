import { solid } from "./kit.js";
// The national peci (songkok) is black velvet. A near-black body would read as all outline ink
// in the fun style, so it is drawn in a deep slate-indigo "velvet" instead.
const C = { base: "#625E96", shade: "#45416F", light: "#DCD9F2", sheen: "#FFFFFF" };
// Seen from the front and a little above: an oval crown on a gently tapering wall with a curved rim.
const TOP = "M5.5 17 A18.5 5 0 0 1 42.5 17 A18.5 5 0 0 1 5.5 17 Z";
const WALL = "M5.5 17 A18.5 5 0 0 0 42.5 17 L40.8 31 Q24 36.5 7.2 31 Z";
const SHEEN = "M10 21.5 Q11 26 10.8 29.5";
export default {
  name: "peci", label: "Peci", group: "Indonesia", story: "Peci lifts, its velvet catches the light", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="peci">
    <path d="${TOP}" fill="${C.shade}"/>
    ${solid(WALL, C, 1.6)}
    <path class="dt" d="M7.6 28.6 Q24 34 40.4 28.6" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <path class="hl" d="${SHEEN}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>
    <path data-part="glint" d="M14 20.5 Q24 24.5 34 20.5 Q24 27.5 14 20.5 Z" fill="${C.sheen}" opacity="0"/></g>
</svg>`,
  glyph: `
  <g data-part="peci"><path d="${TOP}"/><path class="gap" d="${WALL}"/><path d="${WALL}"/>
    <path class="ko dt" d="M8 28.2 Q24 33.6 40 28.2 L39.8 30 Q24 35.4 8.2 30 Z"/>
    <path data-part="glint" class="lit" d="M14 20.5 Q24 24.5 34 20.5 Q24 27.5 14 20.5 Z" opacity="0"/></g>`,
  line: `
  <g data-part="peci"><path class="s" d="${TOP}"/><path class="s" d="${WALL}"/>
    <path data-part="glint" class="lit" d="M14 21 Q24 25 34 21 Q24 27.5 14 21 Z" opacity="0"/></g>`,
  parts: { peci: null, glint: "peci" },
  motion: [
    { verb: "slide", sfx: "swoosh", part: "peci", by: [0, -6], hold: 380, material: "none" },
    { verb: "light", glow: "glint", hold: 200, tone: "none", delay: 250 },
  ],
};
