import { solid } from "./kit.js";
const C = { base: "#2EC4B6", shade: "#1A9C90", light: "#D8F6F2", rope: "#FF7A45" };
// Jump rope held up: two handles, the rope hanging between them in a loop.
// Chunky foam handles, wider at the grip end.
const handle = (x) => `M${x - 3} 4 H${x + 3} A2 2 0 0 1 ${x + 5} 6 C${x + 5} 13 ${x + 3.5} 17 ${x + 3.5} 21 A3.5 3.5 0 0 1 ${x - 3.5} 21 C${x - 3.5} 17 ${x - 5} 13 ${x - 5} 6 A2 2 0 0 1 ${x - 3} 4 Z`;
const HANDLE_L = handle(9), HANDLE_R = handle(39);
const ROPE = "M9 24 C9 45 39 45 39 24";
// The same rope as a 2-unit band for the glyph layer (no strokes there).
const ROPE_BAND = "M8 24 C8 46.3 40 46.3 40 24 H38 C38 43.7 10 43.7 10 24 Z";
export default {
  name: "skipping-rope", label: "Skipping rope", group: "Sports", story: "Rope whips up over the handles and back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rope"><path d="${ROPE}" fill="none" stroke="${C.rope}" stroke-width="2.4" stroke-linecap="round"/></g>
  ${solid(HANDLE_L, C, 1.2)}${solid(HANDLE_R, C, 1.2)}
  <rect class="dt" x="4.6" y="9" width="8.8" height="2" fill="${C.shade}"/><rect class="dt" x="34.6" y="9" width="8.8" height="2" fill="${C.shade}"/>
</svg>`,
  glyph: `
  <g data-part="rope"><path d="${ROPE_BAND}"/></g>
  <path d="${HANDLE_L}"/><path d="${HANDLE_R}"/>
  <rect class="ko dt" x="4.6" y="9" width="8.8" height="2"/><rect class="ko dt" x="34.6" y="9" width="8.8" height="2"/>`,
  line: `
  <g data-part="rope"><path d="${ROPE}"/></g>
  <path class="s" d="${HANDLE_L}"/><path class="s" d="${HANDLE_R}"/>`,
  parts: { rope: null },
  motion: [
    { verb: "open", sfx: "swoosh", part: "rope", hinge: [24, 24], mode: "fold", fold: -0.85, hold: 200, material: "soft" },
  ],
  pen: { 1: [11, 6.2], 2: [11, 6.2] },
};
