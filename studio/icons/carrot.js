import { solid } from "./kit.js";
const C = { base: "#FF8A2B", shade: "#DB6512", light: "#FFE0C2", leaf: "#3DBE6E", leafShade: "#2A9557", soil: "#B07A4A", soilShade: "#8A5A30" };
// A carrot half buried in a soil mound; it is pulled up, its leafy top shakes, and it sinks back.
const CARROT = "M17.2 19 H30.8 A3 3 0 0 1 33.6 23 L25.9 42.6 A2 2 0 0 1 22.1 42.6 L14.4 23 A3 3 0 0 1 17.2 19 Z";
const LEAVES = "M23 20 C17.5 18 14.5 13.5 15 8.5 C19.5 10 22.5 14 24 19 Z M22.2 19 C21.2 14.5 22 10 24.5 6.5 C27 10 27.8 14.5 26.8 19 Z M25 20 C30.5 18 33.5 13.5 33 8.5 C28.5 10 25.5 14 24 19 Z";
const SOIL = "M5 44 C6 37.5 11 34.5 17 34.5 Q24 32.5 31 34.5 C37 34.5 42 37.5 43 44 Z";
export default {
  name: "carrot", label: "Carrot", group: "Fruits & vegetables", story: "Carrot is pulled up from the soil", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="carrot">
    <g data-part="leaves"><path d="${LEAVES}" fill="${C.leaf}"/>
      <path class="dt" d="M24.4 10 V18" fill="none" stroke="${C.leafShade}" stroke-width="1.3" stroke-linecap="round"/></g>
    ${solid(CARROT, C, 0)}
    <path d="M18 25 H22.5 M24.5 30.5 H29" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/>
    <path class="hl" d="M18 22 L20.5 29" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>
  ${solid(SOIL, { base: C.soil, shade: C.soilShade }, 0)}
  <g class="dt" fill="${C.soilShade}"><circle cx="13" cy="40" r="1.2"/><circle cx="34" cy="39" r="1.2"/><circle cx="26" cy="41.5" r="1"/></g>
</svg>`,
  glyph: `
  <g data-part="carrot">
    <g data-part="leaves"><path d="${LEAVES}"/></g>
    <path class="gap" d="${CARROT}"/><path d="${CARROT}"/>
    <rect class="ko dt" x="17.5" y="24.2" width="5.5" height="1.8" rx=".9"/></g>
  <path class="gap" d="${SOIL}"/><path d="${SOIL}"/>`,
  line: `
  <g data-part="carrot">
    <g data-part="leaves"><path class="s lt" d="${LEAVES}"/></g>
    <path class="s" d="${CARROT}"/><path d="M18 25 H22 M25 30.5 H29"/></g>
  <path class="s lt" d="${SOIL}"/>`,
  parts: { carrot: null, leaves: "carrot" },
  motion: [
    { verb: "slide", sfx: "pop", part: "carrot", by: [0, -7], hold: 380, material: "none" },
    { verb: "ring", part: "leaves", pivot: [24, 19], amp: 10, cycles: 2, tone: "none", delay: 220 },
  ],
};
