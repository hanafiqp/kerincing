import { solid, gloss } from "./kit.js";
const C = { base: "#F4A261", shade: "#D9843F", light: "#FFE9D2", pad: "#FFF6EC" };
// A plaster on a slant. Its right end peels up, folds back over the pad, and sticks down again.
const TILT = "rotate(-35 24 24)";
const MAIN = "M11 17 H31 V31 H11 A7 7 0 0 1 11 17 Z";
const TAB = "M31 17 H37 A7 7 0 0 1 37 31 H31 Z";
const PAD = `x="16" y="19.5" width="12" height="9" rx="2"`;
const holes = (pts, fill) => pts.map(([x, y]) => `<circle class="dt" cx="${x}" cy="${y}" r=".9" fill="${fill}"/>`).join("");
export default {
  name: "bandage", label: "Bandage", group: "Health", story: "Plaster end peels back, sticks down", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g transform="${TILT}">
    <g>${solid(MAIN, C, 1.4)}<rect ${PAD} fill="${C.pad}"/>${holes([[9, 22], [9, 26], [12, 24]], C.shade)}${gloss(10, 18.8, 6)}</g>
    <g data-part="tabBack" opacity="0">${solid(TAB, { base: C.light, shade: C.shade }, 1.4)}</g>
    <g data-part="tab">${solid(TAB, C, 1.4)}${holes([[37, 22], [37, 26], [40, 24]], C.shade)}</g></g>
</svg>`,
  glyph: `
  <g transform="${TILT}">
    <path d="${MAIN}"/><rect class="ko" ${PAD}/>
    <g data-part="tabBack" opacity="0"><path class="gap" d="${TAB}"/><path d="${TAB}"/></g>
    <g data-part="tab"><path class="gap" d="${TAB}"/><path d="${TAB}"/></g></g>`,
  line: `
  <g transform="${TILT}">
    <path class="s" d="${MAIN}"/><rect class="s lt" ${PAD}/>
    <g data-part="tabBack" opacity="0"><path class="s lt" d="${TAB}"/></g>
    <g data-part="tab"><path class="s" d="${TAB}"/></g></g>`,
  parts: { tab: null, tabBack: null },
  motion: [{ verb: "open", part: "tab", hinge: [31, 24], mode: "fold", axis: "x", fold: -0.75, back: "tabBack", hold: 480, material: "paper" }],
  pen: { 0: [51.8, 5.8] },
};
