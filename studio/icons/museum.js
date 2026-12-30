import { solid, gloss } from "./kit.js";
const C = { base: "#E7A15A", shade: "#BF7A35", light: "#FFEBD2", glow: "#FFD84D", door: "#A8652A" };
// Temple front: a pediment, a wall cut by two tall bays (the columns are what is left), a step, and a door.
const ROOF = "M22 4.8 Q24 3.6 26 4.8 L42.6 14 A2 2 0 0 1 43.5 15.7 V16 A2 2 0 0 1 41.5 18 H6.5 A2 2 0 0 1 4.5 16 V15.7 A2 2 0 0 1 5.4 14 Z";
const WALL = `x="8" y="16" width="32" height="25"`;
const STEP = "M7 39 H41 A2.5 2.5 0 0 1 43.5 41.5 A2.5 2.5 0 0 1 41 44 H7 A2.5 2.5 0 0 1 4.5 41.5 A2.5 2.5 0 0 1 7 39 Z";
const BAYS = [12.5, 30.5];
const bay = (x, extra = "") => `<rect x="${x}" y="21.5" width="5" height="15" rx="2"${extra}/>`;
const DOOR = "M20.5 39 V28 A3.5 3.5 0 0 1 27.5 28 V39 Z";
export default {
  name: "museum", label: "Museum", group: "Buildings", story: "Great door swings open, the hall glows", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${WALL} fill="${C.base}"/>
  ${BAYS.map((x) => bay(x, ` fill="${C.shade}"`)).join("")}
  <path d="${DOOR}" fill="${C.light}"/>
  <path data-part="hall" d="${DOOR}" fill="${C.glow}" opacity="0"/>
  <g data-part="door"><path d="${DOOR}" fill="${C.door}"/><circle class="dt" cx="25.5" cy="34" r="1" fill="${C.light}"/></g>
  ${solid(STEP, C, 1.2)}${solid(ROOF, C, 1.4)}${gloss(14, 15.4, 6)}
</svg>`,
  glyph: `
  <rect ${WALL}/>
  ${BAYS.map((x) => bay(x, ' class="ko"')).join("")}
  <path class="ko" d="${DOOR}"/>
  <path data-part="hall" d="M22.5 39 V28.5 A1.5 1.5 0 0 1 25.5 28.5 V39 Z" opacity="0"/>
  <g data-part="door"><path class="gap" d="${DOOR}"/><path d="${DOOR}"/></g>
  <path class="gap" d="${STEP}"/><path d="${STEP}"/><path class="gap" d="${ROOF}"/><path d="${ROOF}"/>`,
  line: `
  <rect class="s" ${WALL}/>
  ${BAYS.map((x) => bay(x, ' class="s lt"')).join("")}
  <path class="s lt" d="${DOOR}"/>
  <path data-part="hall" class="lit" d="M22 39 V28.5 A2 2 0 0 1 26 28.5 V39 Z" opacity="0"/>
  <g data-part="door"><path class="s" d="${DOOR}"/></g>
  <path class="s" d="${STEP}"/><path class="s" d="${ROOF}"/>`,
  parts: { door: null, hall: null },
  motion: [
    { verb: "open", part: "door", hinge: [20.5, 33], mode: "fold", axis: "x", fold: 0.2, hold: 700, material: "hard" },
    { verb: "light", glow: "hall", hold: 600, tone: "ping", delay: 180 },
  ],
  pen: { 0: [41.6, 7.4], 1: "M15 22.8 L15 35.2", 2: "M33 22.8 L33 35.2", 6: "M42.2 41.5 L5.8 41.5", 7: [9.2, 6.4] },
};
