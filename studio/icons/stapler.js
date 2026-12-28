import { solid, gloss } from "./kit.js";
const C = { base: "#EF4B42", shade: "#B92F27", metal: "#CBD3DD", metalShade: "#8E99A7" };
const BASE = "M8 35 H40 A3 3 0 0 1 43 38 V38.5 A2.5 2.5 0 0 1 40.5 41 H7.5 A2.5 2.5 0 0 1 5 38.5 V38 A3 3 0 0 1 8 35 Z";
const ARM = "M10 24 H35 A7 7 0 0 1 42 31 A1.5 1.5 0 0 1 40.5 32.5 H10 A3 3 0 0 1 7 29.5 V27 A3 3 0 0 1 10 24 Z";
export default {
  name: "stapler", label: "Stapler", story: "Arm clamps down, ka-chunk", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BASE, C, 1.6)}<rect x="33" y="34" width="7" height="1.6" rx=".8" fill="${C.metal}"/>
  <g transform="rotate(-5 9.5 33)"><g data-part="arm">
    <rect x="11" y="31.5" width="28" height="2.2" rx="1.1" fill="${C.metalShade}"/>
    ${solid(ARM, C, 1.6)}${gloss(13, 26, 14)}</g></g>
  <circle cx="9.5" cy="33" r="3.2" fill="${C.metalShade}"/><circle cx="9.5" cy="33" r="1.2" fill="${C.metal}"/>
</svg>`,
  parts: { arm: null },
  motion: [{ verb: "press", part: "arm", hinge: [9.5, 33], angle: 9, material: "stapler" }],
};
