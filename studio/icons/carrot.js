import { solid } from "./kit.js";
const C = { base: "#FF8A2B", shade: "#DB6512", light: "#FFE0C2", leaf: "#3DBE6E", leafShade: "#2A9557" };
// A carrot on the diagonal: round shoulders at the top right, a point at the bottom left,
// and a fan of three leaves. It pops up and its leafy top shakes as it lands.
const CARROT = "M25.5 13.3 A6.8 6.8 0 0 1 34.7 22.5 L9 41.2 A2 2 0 0 1 6.8 39 Z";
const LEAVES = "M29.5 16 C28 10 30.5 5 35 3.5 C36.5 8.5 35 13 31.5 17.5 Z M32 18.5 C35 13.5 39.5 11 44 11.5 C42.5 16 38 19 32.5 19.5 Z M30.5 17 C32 11.5 35.5 7.5 41 6 C40.5 11 37 15 31.5 18.5 Z";
const RIDGES = "M19.5 23.5 L22 26 M17.5 34.5 L15 32";
export default {
  name: "carrot", label: "Carrot", group: "Fruits & vegetables", story: "Carrot pops up, its leafy top shakes", color: C.base, accent: "#6cc24a",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="carrot">
    <g data-part="leaves"><path d="${LEAVES}" fill="${C.leaf}"/>
      <path class="dt" d="M31.5 16.5 L35 6.5 M33 18 L41.5 12" fill="none" stroke="${C.leafShade}" stroke-width="1.2" stroke-linecap="round"/></g>
    ${solid(CARROT, C, 1.4)}
    <path d="${RIDGES}" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/>
    <path class="hl" d="M24.5 17.5 L28 14.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="carrot">
    <g data-part="leaves"><path d="${LEAVES}"/></g>
    <path class="gap" d="${CARROT}"/><path d="${CARROT}"/>
    <path class="ko dt" d="M18.8 24.2 L20.2 22.8 L22.7 25.3 L21.3 26.7 Z"/></g>`,
  line: `
  <g data-part="carrot">
    <g data-part="leaves"><path class="s ac" d="${LEAVES}"/></g>
    <path class="s" d="${CARROT}"/><path d="${RIDGES}"/></g>`,
  parts: { carrot: null, leaves: "carrot" },
  motion: [
    { verb: "slide", sfx: "pop", part: "carrot", by: [0, -5], hold: 200, material: "none" },
    { verb: "ring", sfx: "rustle", part: "leaves", pivot: [31, 18], amp: 12, cycles: 2, tone: "none", delay: 300 },
  ],
  pen: { 0: "M30.59 15.83 L34.27 4.63 M33.32 18.36 L42.94 12.25 M31.56 16.83 L40.13 6.97", 1: [20, 6.2] },
};
