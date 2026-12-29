import { solid, gloss } from "./kit.js";
const C = { base: "#2FBF71", shade: "#1E9655", light: "#DDF7E8", wood: "#C98A4B", woodShade: "#9E6630" };
// A wooden post with two arrow boards nailed on, one pointing right, one pointing left.
const POST = "M21 42 V8 A3 3 0 0 1 27 8 V42 Z";
const UP = "M12 12 A2 2 0 0 1 14 10 H35 L40 14.5 L35 19 H14 A2 2 0 0 1 12 17 Z";
const DOWN = "M13 22 H34 A2 2 0 0 1 36 24 V29 A2 2 0 0 1 34 31 H13 L8 26.5 Z";
export default {
  name: "signpost", label: "Signpost", group: "Maps & places", story: "Arrow boards flip to point the other way", color: C.base, accent: C.wood,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(POST, { base: C.wood, shade: C.woodShade }, 1.2)}
  <rect class="dt" x="23" y="34" width="2" height="5" rx="1" fill="${C.woodShade}"/>
  <g data-part="up">${solid(UP, C, 1.4)}<rect class="dt" x="16" y="13.6" width="15" height="1.8" rx=".9" fill="${C.light}"/></g>
  <g data-part="down">${solid(DOWN, C, 1.4)}<rect class="dt" x="16" y="25.6" width="15" height="1.8" rx=".9" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${POST}"/>
  <g data-part="up"><path class="gap" d="${UP}"/><path d="${UP}"/><rect class="ko dt" x="16" y="13.4" width="15" height="2.2" rx="1.1"/></g>
  <g data-part="down"><path class="gap" d="${DOWN}"/><path d="${DOWN}"/><rect class="ko dt" x="16" y="25.4" width="15" height="2.2" rx="1.1"/></g>`,
  line: `
  <path class="s ac" d="${POST}"/>
  <g data-part="up"><path class="s" d="${UP}"/><path class="dt" d="M17 14.5 H30"/></g>
  <g data-part="down"><path class="s" d="${DOWN}"/></g>`,
  parts: { up: null, down: null },
  motion: [
    { verb: "open", part: "up", hinge: [24, 14.5], mode: "fold", axis: "y", fold: -1, hold: 450, material: "hard", sfx: "swoosh" },
    { verb: "open", part: "down", hinge: [24, 26.5], mode: "fold", axis: "y", fold: -1, hold: 450, material: "hard", sfx: "none", delay: 160 },
  ],
};
