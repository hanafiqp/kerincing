import { solid, gloss } from "./kit.js";
const C = { base: "#C98A55", shade: "#9A6236", light: "#F7E4CC", page: "#FFFDF7", ring: "#5B6577", ink: "#C9CED8" };
const COVER = "M11 5 H36 A4 4 0 0 1 40 9 V39 A4 4 0 0 1 36 43 H11 A1 1 0 0 1 10 42 V6 A1 1 0 0 1 11 5 Z";
// Spiral: one ring path, rings 3.8 apart, crossing the spine.
const RINGS = [8, 14.4, 20.8, 27.2, 33.6, 40]
  .map((y) => `M7.8 ${y} H12.7 A1.3 1.3 0 0 1 12.7 ${y + 2.6} H7.8 A1.3 1.3 0 0 1 7.8 ${y} Z`).join(" ");
const LABEL = `x="17" y="12" width="13" height="7" rx="3"`;
export default {
  name: "notebook", label: "Notebook", group: "Office & tech", story: "Cover flips open over the spiral", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="inside" d="${COVER}" fill="${C.light}" opacity="0"/>
  <path d="${COVER}" fill="${C.page}"/>
  <rect class="dt" x="15" y="12" width="20" height="1.6" rx=".8" fill="${C.ink}"/>
  <rect class="dt" x="15" y="18" width="20" height="1.6" rx=".8" fill="${C.ink}"/>
  <rect class="dt" x="15" y="24" width="14" height="1.6" rx=".8" fill="${C.ink}"/>
  <g data-part="cover">${solid(COVER, C, 1.6)}
    <rect class="dt" x="33" y="5" width="2.6" height="38" fill="${C.shade}"/>
    <rect ${LABEL} fill="${C.light}"/>${gloss(16, 23, 8)}</g>
  <path d="${RINGS}" fill="${C.ring}"/>
</svg>`,
  glyph: `
  <g data-part="inside" opacity="0"><path class="gap" d="${COVER}"/><path d="${COVER}"/></g>
  <path d="${COVER}"/><rect class="ko" x="14" y="8" width="23" height="32" rx="2.5"/>
  <rect class="dt" x="17" y="13" width="17" height="2" rx="1"/><rect class="dt" x="17" y="19" width="12" height="2" rx="1"/>
  <g data-part="cover"><path class="gap" d="${COVER}"/><path d="${COVER}"/><rect class="ko" ${LABEL}/><rect class="ko dt" x="33" y="5" width="2" height="38"/></g>
  <path class="gap" d="${RINGS}"/><path d="${RINGS}"/>`,
  line: `
  <path data-part="inside" class="s lt" d="${COVER}" opacity="0"/>
  <path class="s lt" d="${COVER}"/><path class="dt" d="M16 13 H34 M16 19 H28"/>
  <g data-part="cover"><path class="s" d="${COVER}"/><rect class="s lt" ${LABEL}/></g>
  <path class="dot" d="${RINGS}"/>`,
  parts: { inside: null, cover: null },
  motion: [{ verb: "open", part: "cover", hinge: [10, 24], mode: "fold", axis: "x", fold: -0.28, back: "inside", hold: 420, material: "paper" }],
  pen: { 4: [2, 5.6] },
};
