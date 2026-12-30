import { solid } from "./kit.js";
// The national peci (songkok) is black velvet. A near-black body would read as all outline ink
// in the fun style, so it is drawn in a deep slate-indigo "velvet" instead.
const C = { base: "#625E96", shade: "#45416F", light: "#DCD9F2", sheen: "#FFFFFF" };
// Seen from the side: a low, slightly tapering velvet cap whose crown dips at the centre crease.
const CAP = "M9 15 C14 14 19 15.4 24 17.2 C29 15.4 34 14 39 15 C41 15.4 41.9 16.6 42.1 18.4 L43.5 31.6 C33 35.2 15 35.2 4.5 31.6 L5.9 18.4 C6.1 16.6 7 15.4 9 15 Z";
const SHEEN = "M9.6 20 Q10.4 24.5 10 29";
export default {
  name: "peci", label: "Peci", group: "Indonesia", story: "Peci lifts, its velvet catches the light", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="peci">
    ${solid(CAP, C, 1.6)}
    <path class="dt" d="M7.6 28.6 Q24 34 40.4 28.6" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <path class="hl" d="${SHEEN}" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>
    <path data-part="glint" d="M30 19.6 L34.6 18.8 L32.4 31.2 L27.8 32 Z" fill="${C.sheen}" opacity="0"/></g>
</svg>`,
  glyph: `
  <g data-part="peci"><path d="${CAP}"/>
    <path class="ko dt" d="M8 28.2 Q24 33.6 40 28.2 L39.8 30 Q24 35.4 8.2 30 Z"/>
    <path data-part="glint" class="lit" d="M30 19.6 L34.6 18.8 L32.4 31.2 L27.8 32 Z" opacity="0"/></g>`,
  line: `
  <g data-part="peci"><path class="s" d="${CAP}"/>
    <path data-part="glint" class="lit" d="M30 19.6 L34.6 18.8 L32.4 31.2 L27.8 32 Z" opacity="0"/></g>`,
  parts: { peci: null, glint: "peci" },
  motion: [
    { verb: "slide", sfx: "swoosh", part: "peci", by: [0, -6], hold: 380, material: "none" },
    { verb: "light", glow: "glint", hold: 200, tone: "none", delay: 250 },
  ],
  pen: { 0: [36.2, 7.3] },
};
