import { solid, gloss } from "./kit.js";
const C = { base: "#7C6CF2", shade: "#5646C9", light: "#E9E5FF", side: "#9D90F7", glow: "#FFD84D" };
// Three blocks of a city at dusk: a low block, a tall tower with a stepped crown, a mid block.
// Each building has one big window; they light up one after another, left to right.
const LEFT = "M7.5 20 H15 V42 H5 V22.5 A2.5 2.5 0 0 1 7.5 20 Z";
const RIGHT = "M33 15 H40.5 A2.5 2.5 0 0 1 43 17.5 V42 H33 Z";
const TOWER = "M19.5 10 H21.5 V7.5 A1.5 1.5 0 0 1 23 6 H25 A1.5 1.5 0 0 1 26.5 7.5 V10 H28.5 A2.5 2.5 0 0 1 31 12.5 V42 H17 V12.5 A2.5 2.5 0 0 1 19.5 10 Z";
const WIN = { winL: [7.5, 25, 5, 7], winT: [20, 15, 8, 9], winR: [35.5, 21, 5, 7] };
const r = ([x, y, w, h], inset = 0, extra = "") =>
  `<rect x="${x + inset}" y="${y + inset}" width="${w - 2 * inset}" height="${h - 2 * inset}" rx="${1.5 - inset / 2}"${extra}/>`;
const SEQ = ["winL", "winT", "winR"];
export default {
  name: "city-skyline", label: "City skyline", group: "Maps & places", story: "Windows light up across the city", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(LEFT, { base: C.side, shade: C.shade }, 1.4)}
  ${solid(RIGHT, { base: C.side, shade: C.shade }, 1.4)}
  ${solid(TOWER, C, 1.4)}
  ${SEQ.map((n) => r(WIN[n], 0, ` fill="${C.light}"`) + r(WIN[n], 0, ` data-part="${n}" fill="${C.glow}" opacity="0"`)).join("")}
  <rect class="dt" x="20" y="29" width="8" height="2" rx="1" fill="${C.shade}" opacity=".6"/>
  <rect class="dt" x="20" y="34" width="8" height="2" rx="1" fill="${C.shade}" opacity=".6"/>
  ${gloss(19, 12, 6)}
</svg>`,
  glyph: `
  <path d="${LEFT}"/><path d="${RIGHT}"/>
  <path class="gap" d="${TOWER}"/><path d="${TOWER}"/>
  ${SEQ.map((n) => r(WIN[n], 0, ` class="ko"`) + r(WIN[n], 1.3, ` data-part="${n}" opacity="0"`)).join("")}
  <rect class="ko dt" x="20" y="30" width="8" height="2.2" rx="1.1"/>`,
  line: `
  <path class="s" d="${LEFT}"/><path class="s" d="${RIGHT}"/>
  <path class="s" d="${TOWER}"/>
  ${SEQ.map((n) => r(WIN[n], 0, ` class="s lt"`) + r(WIN[n], 1.2, ` data-part="${n}" class="lit" opacity="0"`)).join("")}
  <path class="dt" d="M21 31 H27"/>`,
  parts: { winL: null, winT: null, winR: null },
  motion: [{ verb: "light", sequence: SEQ, fill: true, hold: 600, tone: "none", sfx: "sparkle" }],
};
