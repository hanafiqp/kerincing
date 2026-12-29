import { solid } from "./kit.js";
const C = { base: "#4DB85C", shade: "#329A42", light: "#D6F2D2", trunk: "#B97A45", trunkShade: "#94592A" };
// A round leafy tree: a three-lobed crown on a short flared trunk.
// The crown shakes and one leaf breaks off and drifts down to the right.
const CROWN = "M12 30.5 A8 8 0 0 1 8.5 17 A10.5 10.5 0 0 1 24 4.5 A10.5 10.5 0 0 1 39.5 17 A8 8 0 0 1 36 30.5 Q24 33.5 12 30.5 Z";
const TRUNK = "M19.5 44 Q22 40 22 35 V28 H26 V35 Q26 40 28.5 44 Z";
const LEAF = "M33 31.5 Q34.5 27.5 40 27.5 Q38.5 32 33 31.5 Z";
export default {
  name: "tree", label: "Tree", group: "Garden", story: "Tree shakes, a leaf drifts down", color: C.base, accent: C.trunk,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${TRUNK}" fill="${C.trunk}"/>
  <path class="dt" d="M24 42 V36" stroke="${C.trunkShade}" stroke-width="1.4" stroke-linecap="round"/>
  <g data-part="crown">${solid(CROWN, C, 1.6)}
    <path class="hl" d="M14 15 A7 7 0 0 1 19 10" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="1.8" stroke-linecap="round"/>
    <path class="dt" d="M15 24 q3 -2.5 6 0 M27 20 q3 -2.5 6 0" fill="none" stroke="${C.shade}" stroke-width="1.4" stroke-linecap="round"/></g>
  <path data-part="leaf" d="${LEAF}" fill="${C.shade}" opacity="0"/>
</svg>`,
  glyph: `
  <path d="${TRUNK}"/>
  <g data-part="crown"><path class="gap" d="${CROWN}"/><path d="${CROWN}"/></g>
  <path data-part="leaf" d="${LEAF}" opacity="0"/>`,
  line: `
  <path class="s ac" d="${TRUNK}"/>
  <g data-part="crown"><path class="s" d="${CROWN}"/><path class="dt" d="M15 24 q3 -2.5 6 0 M27 20 q3 -2.5 6 0"/></g>
  <path data-part="leaf" class="s" d="${LEAF}" opacity="0"/>`,
  parts: { crown: null, leaf: null },
  motion: [
    { verb: "ring", sfx: "rustle", part: "crown", pivot: [24, 31], style: "rattle", amp: 3, tone: "none" },
    // The leaf fades out (light, 120 + 300 + 350 ms) before the slide springs back (300 + 560 ms).
    { verb: "light", glow: "leaf", hold: 300, tone: "none", delay: 260 },
    { verb: "slide", part: "leaf", by: [3, 12], hold: 560, material: "none", delay: 260 },
  ],
};
