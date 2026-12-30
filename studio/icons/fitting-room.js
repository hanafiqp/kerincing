import { solid, gloss } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6A3DD8", light: "#EDE5FF", rod: "#4B3A8C", glass: "#DDF3FF", frame: "#F2B544" };
// Changing booth: a curtain rod with two curtain halves; they bunch to the sides and show the mirror behind.
const ROD = "M6 5.5 H42 A1.75 1.75 0 0 1 42 9 H6 A1.75 1.75 0 0 1 6 5.5 Z";
const CUR_L = "M7.5 8 H24 V40.6 C21.6 42.4 19.4 42.4 17 40.8 C14.6 42.4 12.4 42.4 10 40.8 C9 41.4 8.2 41.6 7.5 41.6 Z";
const CUR_R = "M24 8 H40.5 V41.6 C39.8 41.6 39 41.4 38 40.8 C35.6 42.4 33.4 42.4 31 40.8 C28.6 42.4 26.4 42.4 24 40.6 Z";
const MIRROR = "M24 13 C28.4 13 31 16.5 31 21 V32 C31 34.5 29 36 27 36 H21 C19 36 17 34.5 17 32 V21 C17 16.5 19.6 13 24 13 Z";
const folds = (x0) => [x0 + 5.5, x0 + 11].map((x) => `<rect class="dt" x="${x - 0.7}" y="11" width="1.4" height="28" rx=".7" fill="${C.shade}" opacity=".7"/>`).join("");
export default {
  name: "fitting-room", label: "Fitting room", group: "Shopping", story: "Curtains swish open, mirror shows", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="15" y="11" width="18" height="27" rx="3" fill="${C.frame}"/>
  <path d="${MIRROR}" fill="${C.glass}"/>
  <rect class="hl" x="20" y="18" width="2" height="9" rx="1" fill="#fff" opacity=".8"/>
  <rect x="11" y="42" width="26" height="2" rx="1" fill="${C.rod}" opacity=".35"/>
  <g data-part="curtainL">${solid(CUR_L, C, 1.2)}${folds(7.5)}${gloss(10, 11, 1.6).replace('height="1.6"', 'height="10"')}</g>
  <g data-part="curtainR">${solid(CUR_R, C, 1.2)}${folds(24)}</g>
  <path d="${ROD}" fill="${C.rod}"/>
</svg>`,
  glyph: `
  <rect x="15" y="11" width="18" height="27" rx="3"/><path class="ko" d="${MIRROR}"/>
  <g data-part="curtainL"><path class="gap" d="${CUR_L}"/><path d="${CUR_L}"/></g>
  <g data-part="curtainR"><path class="gap" d="${CUR_R}"/><path d="${CUR_R}"/><path class="ko dt" d="M23.3 12 h1.4 v26 h-1.4 Z"/></g>
  <path class="gap" d="${ROD}"/><path d="${ROD}"/>`,
  line: `
  <path class="s lt" d="${MIRROR}"/>
  <g data-part="curtainL"><path class="s" d="${CUR_L}"/><path d="M15.5 12 V36"/></g>
  <g data-part="curtainR"><path class="s" d="${CUR_R}"/><path d="M32.5 12 V36"/></g>
  <path class="s" d="${ROD}"/>`,
  parts: { curtainL: null, curtainR: null },
  motion: [
    { verb: "open", sfx: "swoosh", part: "curtainL", hinge: [7.5, 24], mode: "fold", axis: "x", fold: 0.28, hold: 520, material: "soft" },
    { verb: "open", sfx: "none", part: "curtainR", hinge: [40.5, 24], mode: "fold", axis: "x", fold: 0.28, hold: 520, material: "soft" },
  ],
  pen: { 1: [86.6, 7], 3: [23.6, 7], 5: "M42.44 7.25 L5.56 7.25" },
};
