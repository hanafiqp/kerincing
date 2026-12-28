import { solid, gloss } from "./kit.js";
const C = { base: "#2E7DD1", shade: "#1F5DA6", light: "#CFE3FA", frame: "#1B4F8C", frameShade: "#133A69", glow: "#FFE3A0", brass: "#F5C24A" };
const FRAME = "M12 4 H36 A3 3 0 0 1 39 7 V44 H9 V7 A3 3 0 0 1 12 4 Z";
// The door fills the frame opening; behind it the warm room light.
const DOOR = "M15 8 H33 A2 2 0 0 1 35 10 V44 H13 V10 A2 2 0 0 1 15 8 Z";
export default {
  name: "door", label: "Door", group: "Room", story: "Swings open, warm light inside", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FRAME, { base: C.frame, shade: C.frameShade }, 1.5)}
  <path d="${DOOR}" fill="${C.glow}"/>
  <rect class="dt" x="13" y="41" width="22" height="3" fill="#FFD06A"/>
  <g data-part="door">
    <path d="${DOOR}" fill="${C.base}"/>
    <rect class="dt" x="16.5" y="11.5" width="15" height="10" rx="1.2" fill="${C.shade}" opacity=".55"/>
    <rect class="dt" x="16.5" y="28.5" width="15" height="12" rx="1.2" fill="${C.shade}" opacity=".55"/>
    ${gloss(17, 13, 7)}
    <rect x="25" y="23.5" width="7" height="3" rx="1.5" fill="${C.brass}"/></g>
</svg>`,
  glyph: `
  <path d="${FRAME}"/><path class="ko" d="${DOOR}"/>
  <g data-part="door"><path class="gap" d="${DOOR}"/><path d="${DOOR}"/>
    <rect class="ko dt" x="17" y="12" width="14" height="8" rx="1.2"/><rect class="ko dt" x="17" y="30" width="14" height="10" rx="1.2"/>
    <rect class="ko" x="25" y="23.5" width="7" height="3" rx="1.5"/></g>`,
  line: `
  <path d="M7.5 44 V6.5 A3 3 0 0 1 10.5 3.5 H37.5 A3 3 0 0 1 40.5 6.5 V44 M4.5 44 H43.5"/>
  <path d="${DOOR}"/>
  <g data-part="door"><path class="s" d="${DOOR}"/><path class="dt" d="M18 14 H30"/><path d="M26.5 25 H30.5"/></g>`,
  parts: { door: null },
  motion: [{ verb: "open", part: "door", hinge: [13, 26], mode: "fold", axis: "x", fold: 0.28, hold: 450, material: "hard" }],
};
