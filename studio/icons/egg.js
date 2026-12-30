import { solid, gloss } from "./kit.js";
const C = { base: "#FFB25C", shade: "#D98A33", light: "#FFE6C7" };
const Y = { base: "#FFD23A", shade: "#E0A814" }; // yolk
// Egg with a zigzag crack across its middle; the top cap lifts off and the yolk peeks out.
const ZIG = "L14 20 L18 24.5 L22 20 L26 24.5 L30 20 L34 24.5";
const TOP = `M9.4 23 ${ZIG} L38.6 23 C38 14 32 5 24 5 C16 5 10 14 9.4 23 Z`;
const BOTTOM = `M9.4 23 ${ZIG} L38.6 23 C38.9 25 39 26.5 39 28 C39 37 32.5 43 24 43 C15.5 43 9 37 9 28 C9 26.5 9.1 25 9.4 23 Z`;
const YOLK = "M17 25 A7 6 0 0 1 31 25 Z";
const BITS = [[20, 20], [29, 19.5], [24, 22]];
export default {
  name: "egg", label: "Egg", group: "Food", story: "Shell cracks, the top lifts, yolk peeks", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${YOLK}" fill="${Y.base}"/>
  <g data-part="bottom">${solid(BOTTOM, C, 1.4)}
    <circle class="dt" cx="16" cy="33" r="1.2" fill="${C.shade}"/><circle class="dt" cx="30" cy="36" r="1" fill="${C.shade}"/></g>
  <g data-part="top">${solid(TOP, C, 0)}${gloss(15, 12, 5)}</g>
  <g data-part="bits" opacity="0">${BITS.map(([x, y]) => `<rect x="${x - 1.2}" y="${y - 1.2}" width="2.4" height="2.4" rx=".5" fill="${C.light}"/>`).join("")}</g>
</svg>`,
  glyph: `
  <path d="${YOLK}"/>
  <g data-part="bottom"><path class="gap" d="${BOTTOM}"/><path d="${BOTTOM}"/></g>
  <g data-part="top"><path class="gap" d="${TOP}"/><path d="${TOP}"/></g>
  <g data-part="bits" opacity="0">${BITS.map(([x, y]) => `<rect x="${x - 1.2}" y="${y - 1.2}" width="2.4" height="2.4" rx=".5"/>`).join("")}</g>`,
  line: `
  <path class="s lt" d="${YOLK}"/>
  <g data-part="bottom"><path class="s" d="${BOTTOM}"/></g>
  <g data-part="top"><path class="s" d="${TOP}"/></g>
  <g data-part="bits" opacity="0">${BITS.map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1"/>`).join("")}</g>`,
  parts: { bottom: null, top: null, bits: null },
  motion: [{ verb: "tear", sfx: "crack", a: "bottom", b: "top", hingeA: [24, 43], hingeB: [38, 23], angleA: -3, angleB: -24, driftB: [2, -4], flecks: "bits" }],
  pen: { 1: [48.2, 6.9], 2: [50.6, 6.6] },
};
