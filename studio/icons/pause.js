import { solid, gloss } from "./kit.js";
const C = { base: "#FFB020", shade: "#D98C00", light: "#FFF0C7" };
// Two fat, fully rounded bars.
const bar = (x) => `M${x + 4} 7 H${x + 7} A4 4 0 0 1 ${x + 11} 11 V37 A4 4 0 0 1 ${x + 7} 41 H${x + 4} A4 4 0 0 1 ${x} 37 V11 A4 4 0 0 1 ${x + 4} 7 Z`;
const LEFT = bar(8.5), RIGHT = bar(28.5);
export default {
  name: "pause", label: "Pause", group: "Media controls", story: "Bars squash and freeze, then release", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bars">
    <g data-part="left">${solid(LEFT, C, 1.6)}${gloss(11.5, 9.4, 4)}</g>
    <g data-part="right">${solid(RIGHT, C, 1.6)}${gloss(31.5, 9.4, 4)}</g></g>
</svg>`,
  glyph: `
  <g data-part="bars"><path data-part="left" d="${LEFT}"/><path data-part="right" d="${RIGHT}"/></g>`,
  line: `
  <g data-part="bars"><path data-part="left" class="s" d="${LEFT}"/><path data-part="right" class="s" d="${RIGHT}"/></g>`,
  parts: { bars: null, left: "bars", right: "bars" },
  // Press and hold = the music stands still for a moment; the button clicks in and out.
  motion: [{ verb: "press", sfx: "pause", part: "bars", depth: 2, hold: 420, squash: ["left", "right"] }],
  pen: { 0: [11, 6.2], 1: [11, 6.2] },
};
