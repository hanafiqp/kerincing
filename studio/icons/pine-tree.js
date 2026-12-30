import { solid } from "./kit.js";
const C = { base: "#2FAE6B", shade: "#1F8A51", light: "#CFF2DE", trunk: "#B97A45", trunkShade: "#94592A" };
// A conifer: three stacked tiers on a short trunk. Each tier bounces up from its base,
// bottom to top, like the tree growing.
const TIER_B = "M24 22 L41.6 35.3 A1.7 1.7 0 0 1 40.6 38.4 H7.4 A1.7 1.7 0 0 1 6.4 35.3 Z";
const TIER_M = "M24 13 L38 25.6 A1.7 1.7 0 0 1 36.9 28.6 H11.1 A1.7 1.7 0 0 1 10 25.6 Z";
const TIER_T = "M24 4.5 L34.4 16.7 A1.7 1.7 0 0 1 33.1 19.5 H14.9 A1.7 1.7 0 0 1 13.6 16.7 Z";
const TRUNK = "M21 37 H27 V42.5 A1.5 1.5 0 0 1 25.5 44 H22.5 A1.5 1.5 0 0 1 21 42.5 Z";
export default {
  name: "pine-tree", label: "Pine tree", group: "Garden", story: "Tiers bounce up one by one", color: C.base, accent: C.trunk,
  face: { part: "tierB", x: 24, y: 32, s: 0.8 },
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${TRUNK}" fill="${C.trunk}"/>
  <g data-part="tierB">${solid(TIER_B, C, 1.4)}</g>
  <g data-part="tierM">${solid(TIER_M, C, 1.4)}</g>
  <g data-part="tierT">${solid(TIER_T, C, 1.4)}
    <path class="hl" d="M21.5 10 L18 14.5" stroke="#fff" stroke-opacity=".4" stroke-width="1.6" stroke-linecap="round"/></g>
  <path class="dt" d="M16 33 l2 -2 M30 33 l2 -2 M20 24 l2 -2" stroke="${C.shade}" stroke-width="1.4" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <path d="${TRUNK}"/>
  <g data-part="tierB"><path d="${TIER_B}"/></g>
  <g data-part="tierM"><path class="gap" d="${TIER_M}"/><path d="${TIER_M}"/></g>
  <g data-part="tierT"><path class="gap" d="${TIER_T}"/><path d="${TIER_T}"/></g>`,
  line: `
  <path class="s ac" d="${TRUNK}"/>
  <g data-part="tierB"><path class="s" d="${TIER_B}"/></g>
  <g data-part="tierM"><path class="s" d="${TIER_M}"/></g>
  <g data-part="tierT"><path class="s" d="${TIER_T}"/></g>`,
  parts: { tierB: null, tierM: null, tierT: null },
  motion: [
    { verb: "pop", sfx: "rustle", part: "tierB", scale: 1.12, origin: "50% 100%" },
    { verb: "pop", part: "tierM", scale: 1.16, origin: "50% 100%", tone: "none", delay: 150 },
    { verb: "pop", part: "tierT", scale: 1.22, origin: "50% 100%", tone: "none", delay: 300 },
  ],
  pen: { 1: [27.8, 6.3], 3: [3.8, 5.6] },
};
