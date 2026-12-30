import { solid } from "./kit.js";
const C = { base: "#FF6F4F", shade: "#D94E30", light: "#FFE3D9", pole: "#9C6B4E", sand: "#F3D08A", sandShade: "#D9B064" };
// Striped canopy on a pole stuck in a sand mound. The gores alternate coral and light.
const CANOPY = "M5 22 C5 11.5 13.5 5 24 5 C34.5 5 43 11.5 43 22 Q38.25 24.5 33.5 22 Q28.75 24.5 24 22 Q19.25 24.5 14.5 22 Q9.75 24.5 5 22 Z";
const SAND = "M9 43 C11 38.5 17.5 37.5 24 37.5 C30.5 37.5 37 38.5 39 43 Z";
export default {
  name: "beach-umbrella", label: "Beach umbrella", group: "Leisure", story: "A gust tips the canopy, it settles", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="22.5" y="2.5" width="3" height="39" rx="1.5" fill="${C.pole}"/>
  <g data-part="canopy">
    ${solid(CANOPY, C, 1.4)}
    <path class="dt" d="M24 5 C19.5 5.8 15 12 14.5 22 Q19.25 24.5 24 22 Z" fill="${C.light}"/>
    <path class="dt" d="M24 5 C34.5 5 43 11.5 43 22 Q38.25 24.5 33.5 22 C33 12 28.5 5.8 24 5 Z" fill="${C.light}"/>
    <path class="hl" d="M9 16 C10.5 12.5 13 10 16 8.5" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="2" stroke-linecap="round"/></g>
  ${solid(SAND, { base: C.sand, shade: C.sandShade }, 1)}
</svg>`,
  glyph: `
  <rect x="22.5" y="2.5" width="3" height="39" rx="1.5"/>
  <g data-part="canopy"><path class="gap" d="${CANOPY}"/><path d="${CANOPY}"/></g>
  <path class="gap" d="${SAND}"/><path d="${SAND}"/>`,
  line: `
  <rect class="s" x="22.5" y="2.5" width="3" height="37" rx="1.5"/>
  <g data-part="canopy"><path class="s" d="${CANOPY}"/><path d="M24 5 C19.5 5.8 15 12 14.5 22 M24 5 C28.5 5.8 33 12 33.5 22"/></g>
  <path class="s lt" d="${SAND}"/>`,
  parts: { canopy: null },
  motion: [{ verb: "open", part: "canopy", hinge: [24, 6], angle: 10, flop: 0.35, hold: 220, material: "soft" }],
  pen: { 0: "M24 3.8 L24 38.2", 1: [39.8, 6.8], 3: "M10.19 41.01 L17.1 40.63 Q24 40.25 30.9 40.63 L37.81 41.01" },
};
