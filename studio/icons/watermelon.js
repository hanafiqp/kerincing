import { solid } from "./kit.js";
const C = { base: "#FF5A6A", shade: "#D93B4C", light: "#FFE3E6", rind: "#3DBE6E", rindShade: "#2A9557", pith: "#F2FFE6", seed: "#5B3A3A" };
// A half-oval slice cut down the middle: each wedge has green rind, a pale pith band and red flesh.
// Outer edge: an ellipse 20 wide and 23 deep from the cut at y=12; the flesh sits 4 units inside it.
const T = 12;
const wedge = (rx, ry, side) => side < 0
  ? `M${24 - rx} ${T} H24 V${T + ry} A${rx} ${ry} 0 0 1 ${24 - rx} ${T} Z`
  : `M${24 + rx} ${T} H24 V${T + ry} A${rx} ${ry} 0 0 0 ${24 + rx} ${T} Z`;
const RIND_L = wedge(20, 23, -1), RIND_R = wedge(20, 23, 1);
const PITH_L = wedge(17.5, 20.5, -1), PITH_R = wedge(17.5, 20.5, 1);
const FLESH_L = wedge(16, 19, -1), FLESH_R = wedge(16, 19, 1);
// Line layer: the flesh sits a little further in so its outline stays 3+ units from the rind's.
const IN_L = wedge(15.5, 18.5, -1), IN_R = wedge(15.5, 18.5, 1);
const seed = (x, y, r) => `<ellipse cx="${x}" cy="${y}" rx="1.1" ry="1.7" transform="rotate(${r} ${x} ${y})" fill="${C.seed}"/>`;
export default {
  name: "watermelon", label: "Watermelon", group: "Fruits & vegetables", story: "Slice splits into two juicy wedges", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="slice">
    <g data-part="left">${solid(RIND_L, { base: C.rind, shade: C.rindShade }, 1.6)}<path d="${PITH_L}" fill="${C.pith}"/><path d="${FLESH_L}" fill="${C.base}"/>
      ${seed(14, 18, 30)}${seed(19.5, 25, 15)}<g class="dt">${seed(19, 16.5, 20)}${seed(14.5, 25, 35)}</g></g>
    <g data-part="right">${solid(RIND_R, { base: C.rind, shade: C.rindShade }, 1.6)}<path d="${PITH_R}" fill="${C.pith}"/><path d="${FLESH_R}" fill="${C.base}"/>
      ${seed(33, 19, -30)}<g class="dt">${seed(28.5, 26, -15)}${seed(29, 16.5, -20)}</g></g></g>
</svg>`,
  glyph: `
  <g data-part="slice">
    <g data-part="left"><path d="${RIND_L}"/><path class="ko" d="${PITH_L}"/><path d="${FLESH_L}"/>
      <ellipse class="ko" cx="14" cy="18" rx="1.4" ry="2"/><ellipse class="ko" cx="19.5" cy="25" rx="1.4" ry="2"/></g>
    <g data-part="right"><path class="gap" d="${RIND_R}"/><path d="${RIND_R}"/><path class="ko" d="${PITH_R}"/><path d="${FLESH_R}"/>
      <ellipse class="ko" cx="33" cy="19" rx="1.4" ry="2"/></g></g>`,
  line: `
  <g data-part="slice">
    <g data-part="left"><path class="s lt" d="${RIND_L}"/><path class="s" d="${IN_L}"/><circle class="dot" cx="16.5" cy="20"/></g>
    <g data-part="right"><path class="s lt" d="${RIND_R}"/><path class="s" d="${IN_R}"/><circle class="dot" cx="31" cy="22"/></g></g>`,
  parts: { slice: null, left: "slice", right: "slice" },
  motion: [{ verb: "tear", a: "left", b: "right", whole: "slice", hingeA: [24, 35], hingeB: [24, 35], angleA: -9, angleB: 10, driftB: [2, 0] }],
  pen: { 0: [69.2, 5.8], 3: [69.2, 5.8] },
};
