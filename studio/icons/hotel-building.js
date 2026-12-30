import { solid, gloss } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6A3FD4", light: "#EEE6FF", gold: "#FFC94D", goldShade: "#D99A1A", glow: "#FFD84D" };
// The sign's star uses class lit in the line layer: a filled star with no ink outline (gold in fun).
// A broad hotel tower: a star sign on the roof, two tall window bands, an entrance canopy over the door.
const BODY = "M11.5 13 H36.5 A2.5 2.5 0 0 1 39 15.5 V44 H9 V15.5 A2.5 2.5 0 0 1 11.5 13 Z";
const SIGN = "M16.5 4 H31.5 A2.5 2.5 0 0 1 34 6.5 V13.5 A2.5 2.5 0 0 1 31.5 16 H16.5 A2.5 2.5 0 0 1 14 13.5 V6.5 A2.5 2.5 0 0 1 16.5 4 Z";
const STAR = "M24 5.9 L25.1 8.5 L27.8 8.7 L25.7 10.4 L26.4 13.1 L24 11.6 L21.6 13.1 L22.3 10.4 L20.2 8.7 L22.9 8.5 Z";
const WINS = [[13, 19], [27, 19]]; // x, y of the two window bands (8 x 12)
const win = (x, y, extra = "") => `<rect x="${x}" y="${y}" width="8" height="12" rx="1.8"${extra}/>`;
const CANOPY = `x="7" y="32" width="34" height="4.5" rx="2.2"`;
const DOOR = "M19 44 V38.5 A2 2 0 0 1 21 36.5 H27 A2 2 0 0 1 29 38.5 V44 Z";
export default {
  name: "hotel-building", label: "Hotel", group: "Buildings", story: "Star sign pops, rooms light up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.4)}
  ${WINS.map(([x, y]) => win(x, y, ` fill="${C.light}"`)).join("")}
  <g data-part="rooms" opacity="0">${WINS.map(([x, y]) => win(x, y, ` fill="${C.glow}"`)).join("")}</g>
  ${WINS.map(([x, y]) => `<path class="dt" d="M${x} ${y + 4} H${x + 8} M${x} ${y + 8} H${x + 8}" stroke="${C.shade}" stroke-width="1.6"/>`).join("")}
  <path d="${DOOR}" fill="${C.light}"/>
  ${solid(`M9.2 32 H38.8 A2.2 2.2 0 0 1 41 34.2 V34.3 A2.2 2.2 0 0 1 38.8 36.5 H9.2 A2.2 2.2 0 0 1 7 34.3 V34.2 A2.2 2.2 0 0 1 9.2 32 Z`, { base: C.gold, shade: C.goldShade }, 1)}
  <g data-part="sign">${solid(SIGN, { base: C.light, shade: C.shade }, 1.2)}<path d="${STAR}" fill="${C.gold}" stroke="${C.gold}" stroke-width="1" stroke-linejoin="round"/></g>
  ${gloss(12, 15, 6)}
</svg>`,
  glyph: `
  <path d="${BODY}"/>
  ${WINS.map(([x, y]) => win(x, y, ' class="ko"')).join("")}
  <g data-part="rooms" opacity="0">${WINS.map(([x, y]) => `<rect x="${x + 2}" y="${y + 2}" width="4" height="8" rx="1.5"/>`).join("")}</g>
  <path class="ko" d="${DOOR}"/>
  <rect class="gap" ${CANOPY}/><rect ${CANOPY}/>
  <g data-part="sign"><path class="gap" d="${SIGN}"/><path d="${SIGN}"/><path class="ko" d="${STAR}"/></g>`,
  line: `
  <path class="s" d="${BODY}"/>
  ${WINS.map(([x, y]) => win(x, y, ' class="s lt"')).join("")}
  <g data-part="rooms" opacity="0">${WINS.map(([x, y]) => `<rect class="lit" x="${x + 1.5}" y="${y + 1.5}" width="5" height="9" rx="1.2"/>`).join("")}</g>
  <path class="s lt" d="${DOOR}"/>
  <rect class="s" ${CANOPY}/>
  <g data-part="sign"><path class="s" d="${SIGN}"/><path class="lit" d="${STAR}"/></g>`,
  parts: { sign: null, rooms: null },
  motion: [
    { verb: "pop", part: "sign", scale: 1.3, beats: 2, sfx: "sparkle" },
    { verb: "light", glow: "rooms", hold: 500, tone: "none", delay: 250 },
  ],
  pen: { 0: [30.8, 7.4], 6: "M39.7 34.25 L8.3 34.25" },
};
