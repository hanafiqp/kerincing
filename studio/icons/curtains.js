import { solid } from "./kit.js";
const C = { base: "#E0507A", shade: "#B23358", light: "#F9C9D7", rod: "#E2A93B", rodShade: "#B8821E", sky: "#CDE9FF", sun: "#FFD54A", bar: "#F4F1EC" };
// Two panels meet in the middle with a soft wavy hem.
const LEFT = "M8 9 H24 V40 Q20 42.4 16 40 Q12 42.4 8 40 Z";
const RIGHT = "M24 9 H40 V40 Q36 42.4 32 40 Q28 42.4 24 40 Z";
const ROD = "M6.5 5.5 H41.5 A2 2 0 0 1 41.5 9.5 H6.5 A2 2 0 0 1 6.5 5.5 Z";
const pleat = (x) => `<rect class="dt" x="${x}" y="11" width="1.6" height="28" rx=".8" fill="${C.shade}" opacity=".5"/>`;
export default {
  name: "curtains", label: "Curtains", group: "Room", story: "Curtains draw apart, sunlight in", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="10" y="11" width="28" height="29" rx="3" fill="${C.sky}"/>
  <rect class="dt" x="23.2" y="11" width="1.6" height="29" fill="${C.bar}"/><rect class="dt" x="10" y="24.7" width="28" height="1.6" fill="${C.bar}"/>
  <circle cx="29" cy="18.5" r="3.6" fill="${C.sun}"/>
  <g data-part="left">${solid(LEFT, C, 1.2)}${pleat(12)}${pleat(16.5)}${pleat(21)}</g>
  <g data-part="right">${solid(RIGHT, C, 1.2)}${pleat(26.5)}${pleat(31)}${pleat(35.5)}</g>
  ${solid(ROD, { base: C.rod, shade: C.rodShade }, 1)}
  <circle class="dt" cx="5.5" cy="7.5" r="1.6" fill="${C.rodShade}"/><circle class="dt" cx="42.5" cy="7.5" r="1.6" fill="${C.rodShade}"/>
</svg>`,
  glyph: `
  <rect x="9" y="10" width="30" height="31" rx="3.5"/><rect class="ko" x="12" y="13" width="24" height="25" rx="2"/>
  <circle cx="29" cy="18.5" r="3.6"/>
  <g data-part="left"><path class="gap" d="${LEFT}"/><path d="${LEFT}"/><rect class="ko dt" x="15.7" y="12" width="1.6" height="26" rx=".8"/></g>
  <g data-part="right"><path class="gap" d="${RIGHT}"/><path d="${RIGHT}"/><rect class="ko dt" x="30.7" y="12" width="1.6" height="26" rx=".8"/></g>
  <path class="gap" d="${ROD}"/><path d="${ROD}"/>`,
  line: `
  <rect class="s lt" x="10" y="11" width="28" height="29" rx="3"/><circle class="s" cx="29" cy="18.5" r="3.6"/>
  <g data-part="left"><path class="s" d="${LEFT}"/><path class="dt" d="M16 14 V37"/></g>
  <g data-part="right"><path class="s" d="${RIGHT}"/><path class="dt" d="M32 14 V37"/></g>
  <path class="s" d="${ROD}"/>`,
  parts: { left: null, right: null },
  motion: [
    { verb: "open", part: "left", hinge: [8, 24], mode: "fold", axis: "x", fold: 0.38, hold: 600, material: "soft" },
    { verb: "open", part: "right", hinge: [40, 24], mode: "fold", axis: "x", fold: 0.38, hold: 600, material: "soft" },
  ],
  pen: { 2: [81.8, 6.7], 4: [21.8, 6.7], 6: "M42.19 7.5 L5.81 7.5" },
};
