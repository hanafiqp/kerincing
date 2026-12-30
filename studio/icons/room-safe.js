import { solid, gloss } from "./kit.js";
const C = { base: "#5E8FD6", shade: "#3F6DB0", light: "#E0EAF8", door: "#78A3E0", inside: "#262E3A", gold: "#F5C542", goldShade: "#C99A1E" };
const BODY = "M9 6 H39 A3 3 0 0 1 42 9 V38 A3 3 0 0 1 39 41 H9 A3 3 0 0 1 6 38 V9 A3 3 0 0 1 9 6 Z";
const DOOR = "M13 10 H35 A3 3 0 0 1 38 13 V34 A3 3 0 0 1 35 37 H13 A3 3 0 0 1 10 34 V13 A3 3 0 0 1 13 10 Z";
// Two gold bars stacked inside, seen once the door swings open.
const BARS = "M21 37 L22.5 32 H34 L35.5 37 Z M24 32 L25.5 28 H31 L32.5 32 Z";
export default {
  name: "room-safe", label: "Room safe", group: "Room", story: "Dial spins, door swings open", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect class="dt" x="9" y="40" width="5" height="3" rx="1" fill="${C.shade}"/><rect class="dt" x="34" y="40" width="5" height="3" rx="1" fill="${C.shade}"/>
  ${solid(BODY, C, 1.5)}
  <path d="${DOOR}" fill="${C.inside}"/>
  <path d="${BARS}" fill="${C.gold}"/>
  <rect class="dt" x="25" y="33.8" width="7" height="1.6" rx=".8" fill="${C.goldShade}"/>
  <g data-part="door">
    <path d="${DOOR}" fill="${C.door}"/>
    <rect class="dt" x="13" y="13" width="22" height="21" rx="1.5" fill="none" stroke="${C.shade}" stroke-opacity=".5" stroke-width="1.2"/>
    <rect class="dt" x="8.5" y="14" width="3" height="4" rx="1" fill="${C.shade}"/><rect class="dt" x="8.5" y="29" width="3" height="4" rx="1" fill="${C.shade}"/>
    ${gloss(14, 12, 8)}
    <g data-part="dial">
      <circle cx="27" cy="23.5" r="6" fill="${C.light}"/>
      <rect x="25.5" y="18.5" width="3" height="10" rx="1.5" fill="${C.shade}"/>
      <circle class="dt" cx="27" cy="23.5" r="1.2" fill="${C.light}"/></g></g>
</svg>`,
  glyph: `
  <rect class="dt" x="9" y="40" width="5" height="3" rx="1"/><rect class="dt" x="34" y="40" width="5" height="3" rx="1"/>
  <path d="${BODY}"/><path class="ko" d="${DOOR}"/><path transform="translate(0 -2)" d="${BARS}"/>
  <g data-part="door"><path class="gap" d="${DOOR}"/><path d="${DOOR}"/>
    <g data-part="dial"><circle class="ko" cx="27" cy="23.5" r="6"/><rect x="25.5" y="19.5" width="3" height="8" rx="1.5"/></g></g>`,
  line: `
  <rect class="s" x="4.5" y="4.5" width="39" height="38" rx="4"/>
  <rect class="s lt" x="10" y="10" width="28" height="27" rx="3"/><path class="s" transform="translate(0 -1)" d="${BARS}"/>
  <g data-part="door"><path class="s" d="${DOOR}"/>
    <g data-part="dial"><circle class="s lt" cx="27" cy="23.5" r="6.5"/><circle class="dot" cx="27" cy="21.5" r="1.4"/></g></g>`,
  parts: { door: null, dial: "door" },
  motion: [
    { verb: "spin", part: "dial", pivot: [27, 23.5], turns: 1, dir: 1, duration: 700, sound: "whirr" },
    { verb: "open", part: "door", hinge: [10, 23.5], mode: "fold", axis: "x", fold: 0.24, hold: 500, material: "hard", delay: 850 },
  ],
  pen: { 0: [38.6, 7.4], 2: "M34.2 34.5 L22.3 34.5 M31.2 30 L25.3 30" },
};
