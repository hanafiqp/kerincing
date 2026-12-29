import { solid } from "./kit.js";
const C = { base: "#0EA5E9", shade: "#0A7DB3" };
const A = { base: "#FFB020", shade: "#D98A00" };
// A shipping container: ribbed side, corner blocks that stick out, and a door with two lock rods. Goods show when the door opens.
const HULL = "M6 9.5 H11 A2 2 0 0 1 13 11.5 H35 A2 2 0 0 1 37 9.5 H42 A2 2 0 0 1 44 11.5 V36.5 A2 2 0 0 1 42 38.5 H37 A2 2 0 0 1 35 36.5 H13 A2 2 0 0 1 11 38.5 H6 A2 2 0 0 1 4 36.5 V11.5 A2 2 0 0 1 6 9.5 Z"; // corner blocks top and bottom
const DOOR = "M9.5 15 H18.5 A2 2 0 0 1 20.5 17 V31 A2 2 0 0 1 18.5 33 H9.5 A2 2 0 0 1 7.5 31 V17 A2 2 0 0 1 9.5 15 Z";
const HOLD = "M9.5 15 H18.5 A2 2 0 0 1 20.5 17 V31 A2 2 0 0 1 18.5 33 H9.5 A2 2 0 0 1 7.5 31 V17 A2 2 0 0 1 9.5 15 Z";
export default {
  name: "container", label: "Container", group: "Build & deploy", story: "Door swings open, clangs shut", color: C.base, accent: A.base,
  body: "metal", size: 3.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(HULL, C, 1.8)}
  ${[24.5, 30.5, 36.5].map((x) => `<rect x="${x}" y="15" width="3" height="18" rx="1.5" fill="${C.shade}"/>`).join("")}
  <path d="${HOLD}" fill="#FFF8E8"/>
  <g data-part="door"><path d="${DOOR}" fill="${A.base}"/>${[10.5, 15].map((x) => `<rect x="${x}" y="17" width="2.4" height="14" rx="1.2" fill="${A.shade}"/>`).join("")}</g>
</svg>`,
  glyph: `
  <path d="${HULL}"/>
  ${[24.5, 30.5, 36.5].map((x) => `<rect class="ko" x="${x}" y="15" width="3" height="18" rx="1.5"/>`).join("")}
  <g data-part="door"><path class="ko" d="${DOOR}"/><rect x="12.4" y="19" width="3.2" height="10" rx="1.6"/></g>`,
  line: `
  <path class="s" d="${HULL}"/><path d="M26 17 V31 M32 17 V31 M38 17 V31"/><path class="s lt" d="${HOLD}"/>
  <g data-part="door"><path class="s ac" d="${DOOR}"/><path d="M14 19.5 V28.5"/></g>`,
  parts: { door: null },
  motion: [
    { verb: "open", part: "door", hinge: [7.5, 24], mode: "fold", axis: "x", fold: 0.25, hold: 360 },
  ],
};
