import { solid, gloss } from "./kit.js";
const C = { base: "#F06595", shade: "#C2255C", light: "#FFDEEB", cream: "#FFF4E6", creamShade: "#E8CFB0" };
// Three folded towels. The top towel unfolds forward, draping its light underside down the front of the stack.
const towel = (x, y, w, h = 9) => `M${x + 4} ${y} H${x + w - 4} A4 4 0 0 1 ${x + w} ${y + 4} V${y + h - 4} A4 4 0 0 1 ${x + w - 4} ${y + h} H${x + 4} A4 4 0 0 1 ${x} ${y + h - 4} V${y + 4} A4 4 0 0 1 ${x + 4} ${y} Z`;
const BOTTOM = towel(5, 34, 38), MIDDLE = towel(6, 25, 36), TOP = towel(7, 16, 34);
const band = (y, x, w) => `<rect class="dt" x="${x}" y="${y}" width="${w}" height="1.6" fill="#fff" opacity=".6"/>`;
export default {
  name: "towel-stack", label: "Towel stack", group: "Housekeeping", story: "Top towel unfolds, flops back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOTTOM, C, 1.4)}${band(40, 5, 38)}
  ${solid(MIDDLE, { base: C.cream, shade: C.creamShade }, 1.2)}<rect class="dt" x="6" y="31" width="36" height="1.6" fill="${C.base}" opacity=".5"/>
  ${solid(TOP, C, 1.2)}${band(22, 7, 34)}
  <g data-part="fold"><path d="${TOP}" fill="${C.base}"/>${band(22, 7, 34)}${gloss(11, 18, 10)}</g>
  <g data-part="foldBack" opacity="0"><path d="${TOP}" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <path d="${BOTTOM}"/><path class="gap" d="${MIDDLE}"/><path d="${MIDDLE}"/><path class="gap" d="${TOP}"/><path d="${TOP}"/>
  <rect class="ko dt" x="6" y="31" width="36" height="1.6"/>
  <g data-part="fold"><path class="gap" d="${TOP}"/><path d="${TOP}"/><rect class="ko dt" x="7" y="22" width="34" height="1.6"/></g>
  <g data-part="foldBack" opacity="0"><path class="gap" d="${TOP}"/><path class="t2" d="${TOP}"/></g>`,
  line: `
  <path class="s" d="${BOTTOM}"/><path class="s lt" d="${MIDDLE}"/><path class="s" d="${TOP}"/>
  <path class="dt" d="M10 39 H38"/>
  <g data-part="fold"><path class="s" d="${TOP}"/><path class="dt" d="M11 21 H37"/></g>
  <g data-part="foldBack" opacity="0"><path class="s lt" d="${TOP}"/></g>`,
  parts: { fold: null, foldBack: null },
  motion: [{ verb: "open", part: "fold", hinge: [24, 25], mode: "fold", fold: -1.4, back: "foldBack", hold: 360, material: "soft" }],
  pen: { 0: [45.2, 6.4] },
};
