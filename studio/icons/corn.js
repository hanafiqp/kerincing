import { solid } from "./kit.js";
const C = { base: "#FFC928", shade: "#E09E00", light: "#FFF0B8", husk: "#7CCB4E", huskShade: "#57A12E" };
// A cob wrapped at the base by two husk leaves, each hinged where it meets the stalk.
const COB = "M24 4 C29.5 4 32 10 32 18 V32 C32 36 28.5 38.5 24 38.5 C19.5 38.5 16 36 16 32 V18 C16 10 18.5 4 24 4 Z";
const HUSK_L = "M25 44 C15 43 8.5 33 9 17 C14.5 22.5 19.5 28.5 23.5 36 Z";
const HUSK_R = "M23 44 C33 43 39.5 33 39 17 C33.5 22.5 28.5 28.5 24.5 36 Z";
const ROWS = [10, 15, 20, 25, 30].map((y) => `<path class="dt" d="M18 ${y} H30" fill="none" stroke="${C.shade}" stroke-width="1.2" stroke-linecap="round"/>`).join("");
export default {
  name: "corn", label: "Corn", group: "Fruits & vegetables", story: "Husks peel open to show the cob", color: C.base, accent: "#6cc24a",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(COB, C, 1.2)}${ROWS}
  <path class="dt" d="M21 7 V34 M27 7 V34" fill="none" stroke="${C.shade}" stroke-width="1.2" stroke-linecap="round"/>
  <path class="hl" d="M19 26 V15 A6 6 0 0 1 20.5 10" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
  <g data-part="huskL">${solid(HUSK_L, { base: C.husk, shade: C.huskShade }, 1.2)}</g>
  <g data-part="huskR">${solid(HUSK_R, { base: C.husk, shade: C.huskShade }, 1.2)}</g>
</svg>`,
  glyph: `
  <path d="${COB}"/><rect class="ko dt" x="18" y="14" width="12" height="2" rx="1"/><rect class="ko dt" x="18" y="21" width="12" height="2" rx="1"/>
  <g data-part="huskL"><path class="gap" d="${HUSK_L}"/><path d="${HUSK_L}"/></g>
  <g data-part="huskR"><path class="gap" d="${HUSK_R}"/><path d="${HUSK_R}"/></g>`,
  line: `
  <path class="s" d="${COB}"/><path d="M20 13 H28 M20 20 H28"/>
  <g data-part="huskL"><path class="s ac" d="${HUSK_L}"/></g>
  <g data-part="huskR"><path class="s ac" d="${HUSK_R}"/></g>`,
  parts: { huskL: null, huskR: null },
  motion: [
    { verb: "open", sfx: "rustle", part: "huskL", hinge: [22, 43], angle: -13, hold: 420, material: "soft" },
    { verb: "open", part: "huskR", hinge: [26, 43], angle: 13, hold: 420, material: "soft", delay: 40 },
  ],
  pen: { 0: [8, 6.3], 2: "M24.33 42.87 L20.92 38.77 Q17.52 34.67 14.89 30.04 L8.5 18.78", 3: "M23.67 42.87 L27.08 38.77 Q30.48 34.67 33.11 30.04 L39.5 18.78" },
};
