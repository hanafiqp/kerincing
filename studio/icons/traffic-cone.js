import { solid, gloss } from "./kit.js";
const C = { base: "#FF6A1F", shade: "#D94C05", light: "#FFE2D1" };
// Traffic cone on its square base with two reflective bands.
const CONE = "M21 6 A2 2 0 0 1 23 4.5 H25 A2 2 0 0 1 27 6 L37 38 H11 Z";
const BASE = "M7.5 37 H40.5 A2.5 2.5 0 0 1 43 39.5 V40.5 A2.5 2.5 0 0 1 40.5 43 H7.5 A2.5 2.5 0 0 1 5 40.5 V39.5 A2.5 2.5 0 0 1 7.5 37 Z";
const BAND1 = "M18.5 14 H29.5 L31.06 19 H16.94 Z";
const BAND2 = "M15.06 25 H32.94 L34.5 30 H13.5 Z";
export default {
  name: "traffic-cone", label: "Traffic cone", group: "Tools", story: "Cone gets bumped, wobbles back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="cone">${solid(BASE, C, 1.4)}${solid(CONE, C, 0)}
    <path class="sh" d="M27 6 L37 38 H33 Z" fill="${C.shade}" opacity=".5"/>
    <path d="${BAND1}" fill="${C.light}"/><path d="${BAND2}" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <g data-part="cone"><path d="${BASE}"/><path class="gap" d="${CONE}"/><path d="${CONE}"/>
    <path class="ko" d="${BAND1}"/><path class="ko" d="${BAND2}"/></g>`,
  line: `
  <g data-part="cone"><path class="s" d="${BASE}"/><path class="s" d="${CONE}"/>
    <path class="s lt" d="${BAND1}"/><path class="s lt" d="${BAND2}"/></g>`,
  parts: { cone: null },
  motion: [
    // Rocks on its base after a bump, dying away every 170 ms; a rubbery boing on the bump.
    { verb: "ring", part: "cone", pivot: [24, 43], style: "swing", amp: 10, cycles: 2, tone: "none", sfx: "boing" },
  ],
  pen: { 0: "M41.7 40 L6.3 40", 1: [4.4, 7], 2: "M29.76 16.5 L18.24 16.5", 3: "M33.2 27.5 L14.8 27.5" },
};
