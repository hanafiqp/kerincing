import { solid, gloss } from "./kit.js";
const C = { base: "#1FB5C9", shade: "#12899A", light: "#D2F3F8", drink: "#FFB020", drinkShade: "#D98B00", glow: "#FFF3B0" };
// Front view of a small hotel fridge. The door is hinged on its left edge; behind it a cream cabinet with drinks.
const BODY = "M15.5 5 H38.5 A3.5 3.5 0 0 1 42 8.5 V40.5 A2.5 2.5 0 0 1 39.5 43 H14.5 A2.5 2.5 0 0 1 12 40.5 V8.5 A3.5 3.5 0 0 1 15.5 5 Z";
const DOOR = "M15.5 5 H38.5 A3.5 3.5 0 0 1 42 8.5 V36 A2 2 0 0 1 40 38 H14 A2 2 0 0 1 12 36 V8.5 A3.5 3.5 0 0 1 15.5 5 Z";
const CAB = "M17 8.5 H37 A1.5 1.5 0 0 1 38.5 10 V33 A1.5 1.5 0 0 1 37 34.5 H17 A1.5 1.5 0 0 1 15.5 33 V10 A1.5 1.5 0 0 1 17 8.5 Z";
const BOTTLE = "M20 11.5 H22.5 V14.5 L24.5 17 V22 H18 V17 L20 14.5 Z";
const CAN = "M28 13.5 H34 A1 1 0 0 1 35 14.5 V22 H27 V14.5 A1 1 0 0 1 28 13.5 Z";
const JUICE = "M19 26 L21 24.5 H24 L26 26 V33 H19 Z";
const HANDLE = "M35.5 12 A1.5 1.5 0 0 1 38.5 12 V24 A1.5 1.5 0 0 1 35.5 24 Z";
export default {
  name: "minibar", label: "Minibar", group: "Hotel room", story: "Door swings open, light comes on", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.4)}
  <rect class="dt" x="16" y="39.5" width="22" height="1.6" rx=".8" fill="${C.shade}"/>
  <path d="${CAB}" fill="${C.light}"/>
  <rect data-part="glow" x="15.5" y="8.5" width="23" height="26" rx="1.5" fill="${C.glow}" opacity="0"/>
  <rect class="dt" x="15.5" y="22.5" width="23" height="1.6" fill="${C.shade}" opacity=".5"/>
  <path d="${BOTTLE}" fill="${C.drink}"/><path d="${CAN}" fill="${C.base}"/><path d="${JUICE}" fill="${C.drinkShade}"/>
  <g data-part="door"><path d="${DOOR}" fill="${C.base}"/>
    <path d="${HANDLE}" fill="${C.light}"/>
    <rect class="dt" x="16" y="9" width="6" height="2" rx="1" fill="${C.light}" opacity=".6"/>
    ${gloss(16, 32.5, 10)}</g>
  <g data-part="inner" opacity="0"><path d="${DOOR}" fill="${C.light}"/>
    <rect x="14.5" y="22" width="25" height="6" rx="1.5" fill="${C.shade}"/>
    <rect class="dt" x="14.5" y="12" width="25" height="4" rx="1.5" fill="${C.shade}" opacity=".5"/></g>
</svg>`,
  glyph: `
  <path d="${BODY}"/><path class="ko" d="${CAB}"/>
  <g data-part="glow" opacity="0"><path class="lit" d="${CAB}"/></g>
  <path d="${BOTTLE}"/><path d="${CAN}"/><path d="${JUICE}"/>
  <g data-part="door"><path class="gap" d="${DOOR}"/><path d="${DOOR}"/><path class="ko" d="${HANDLE}"/></g>
  <g data-part="inner" opacity="0"><path class="gap" d="${DOOR}"/><path class="t2" d="${DOOR}"/>
    <rect class="ko" x="15" y="22" width="24" height="6" rx="2"/></g>`,
  line: `
  <path class="s" d="${BODY}"/><path class="s lt" d="${CAB}"/>
  <g data-part="glow" opacity="0"><path class="lit" d="${CAB}"/></g>
  <path class="dt" d="M16.5 23.5 H37.5"/>
  <path class="s" d="${BOTTLE}"/><path class="s" d="${CAN}"/>
  <g data-part="door"><path class="s" d="${DOOR}"/><path class="s lt" d="${HANDLE}"/></g>
  <g data-part="inner" opacity="0"><path class="s lt" d="${DOOR}"/><rect class="s" x="15" y="22" width="24" height="6" rx="2"/></g>`,
  parts: { glow: null, door: null, inner: null },
  motion: [
    { verb: "open", part: "door", hinge: [12, 21], mode: "fold", axis: "x", fold: -0.26, back: "inner", hold: 700, material: "hard" },
    { verb: "light", glow: "glow", delay: 230, hold: 380, tone: "none" },
  ],
  pen: { 0: [66.2, 7.4], 7: "M37 11.8 L37 24.2", 9: "M16.3 25 L37.7 25" },
};
