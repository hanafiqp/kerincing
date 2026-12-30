import { solid, gloss } from "./kit.js";
const C = { base: "#3FC1E3", shade: "#1F8FB3", deep: "#176F8C", light: "#D3F2FB", inside: "#EEFAFF", lamp: "#FFF4BF" };
const CAB = "M14 5 H34 A3 3 0 0 1 37 8 V40 A2 2 0 0 1 35 42 H13 A2 2 0 0 1 11 40 V8 A3 3 0 0 1 14 5 Z";
const FREEZER = "M14 5 H34 A3 3 0 0 1 37 8 V16 H11 V8 A3 3 0 0 1 14 5 Z";
const DOOR = "M11 19 H37 V40 A2 2 0 0 1 35 42 H13 A2 2 0 0 1 11 40 Z";
export default {
  name: "fridge", label: "Fridge", group: "Food & drink", story: "Door swings open, light comes on", color: C.base,
  body: "metal", size: 2.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect class="dt" x="13" y="41" width="4" height="3" rx="1" fill="${C.deep}"/><rect class="dt" x="31" y="41" width="4" height="3" rx="1" fill="${C.deep}"/>
  ${solid(CAB, { base: C.shade, shade: C.deep }, 1.6)}
  <rect x="14" y="21.5" width="20" height="17.5" rx="1.5" fill="${C.inside}"/>
  <rect data-part="inLight" x="14" y="21.5" width="20" height="17.5" rx="1.5" fill="${C.lamp}" opacity="0"/>
  <rect class="dt" x="14" y="29" width="20" height="1.6" fill="${C.light}"/>
  <rect class="dt" x="17" y="23.5" width="4" height="5.5" rx="1" fill="${C.base}"/><rect class="dt" x="25" y="32" width="6" height="7" rx="1.2" fill="#FF8A65"/>
  <path d="${FREEZER}" fill="${C.base}"/>
  <rect x="31" y="8.5" width="3" height="5" rx="1.5" fill="${C.light}"/>
  ${gloss(14, 8, 8)}
  <path data-part="doorBack" d="${DOOR}" fill="${C.light}" opacity="0"/>
  <g data-part="door">
    <path d="${DOOR}" fill="${C.base}"/>
    <rect x="31" y="22" width="3" height="9" rx="1.5" fill="${C.light}"/>
    ${gloss(14, 22, 8)}</g>
</svg>`,
  glyph: `
  <rect class="dt" x="13" y="41" width="4" height="3" rx="1"/><rect class="dt" x="31" y="41" width="4" height="3" rx="1"/>
  <path d="${CAB}"/>
  <rect class="ko" x="14" y="21.5" width="20" height="17.5" rx="1.5"/>
  <rect data-part="inLight" x="16" y="23.5" width="16" height="13.5" rx="1" opacity="0"/>
  <rect class="dt" x="14" y="29" width="20" height="1.6"/>
  <rect class="ko" x="11" y="16.5" width="26" height="2"/>
  <rect class="ko" x="31" y="8.5" width="3" height="5" rx="1.5"/>
  <g data-part="doorBack" opacity="0"><path class="gap" d="${DOOR}"/><path d="${DOOR}"/><rect class="ko dt" x="14" y="27" width="20" height="2" rx="1"/></g>
  <g data-part="door"><path d="${DOOR}"/><rect class="ko" x="31" y="22" width="3" height="9" rx="1.5"/></g>`,
  line: `
  <path class="s" d="${CAB}"/>
  <rect class="s lt" x="14" y="21.5" width="20" height="17.5" rx="2"/>
  <rect data-part="inLight" class="lit" x="17" y="24.5" width="14" height="11.5" rx="1" opacity="0"/>
  <path class="s" d="${FREEZER}"/>
  <path d="M32.5 9.5 V12.5"/>
  <path data-part="doorBack" class="s" d="${DOOR}" opacity="0"/>
  <g data-part="door"><path class="s" d="${DOOR}"/><path d="M32.5 23 V30"/></g>`,
  parts: { inLight: null, doorBack: null, door: null },
  motion: [
    { verb: "open", part: "door", hinge: [11, 30.5], mode: "fold", axis: "x", fold: -0.32, back: "doorBack", hold: 700, material: "soft" },
    { verb: "light", glow: "inLight", hold: 700, tone: "hum", delay: 150 },
  ],
  pen: { 6: [14.6, 6.8] },
};
