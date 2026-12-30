import { solid } from "./kit.js";
const C = { base: "#6366F1", shade: "#4547C9", light: "#FFF8E8" };
const TILE = "M11 6.5 H37 A7 7 0 0 1 44 13.5 V34.5 A7 7 0 0 1 37 41.5 H11 A7 7 0 0 1 4 34.5 V13.5 A7 7 0 0 1 11 6.5 Z";
const LT = "M20.19 19.25 L16.39 24 L20.19 28.75 A2.8 2.8 0 0 1 15.81 32.25 L10.61 25.75 A2.8 2.8 0 0 1 10.61 22.25 L15.81 15.75 A2.8 2.8 0 0 1 20.19 19.25 Z";
const GT = "M32.19 15.75 L37.39 22.25 A2.8 2.8 0 0 1 37.39 25.75 L32.19 32.25 A2.8 2.8 0 0 1 27.81 28.75 L31.61 24 L27.81 19.25 A2.8 2.8 0 0 1 32.19 15.75 Z";
export default {
  name: "code-block", label: "Code block", group: "Code & git", story: "Block clicks down, brackets open", color: C.base,
  body: "ui", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="block">${solid(TILE, C, 1.6)}
    <path data-part="lt" d="${LT}" fill="${C.light}"/><path data-part="gt" d="${GT}" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <g data-part="block"><path d="${TILE}"/><path data-part="lt" class="ko" d="${LT}"/><path data-part="gt" class="ko" d="${GT}"/></g>`,
  line: `
  <g data-part="block"><path class="s" d="${TILE}"/><path data-part="lt" class="s lt" d="${LT}"/><path data-part="gt" class="s lt" d="${GT}"/></g>`,
  parts: { block: null, lt: "block", gt: "block" },
  motion: [
    { verb: "press", part: "block", depth: 2, sfx: "pair" },
    { verb: "slide", part: "lt", by: [-2.5, 0], hold: 220, material: "none", sfx: "none", delay: 90 },
    { verb: "slide", part: "gt", by: [2.5, 0], hold: 220, material: "none", sfx: "none", delay: 90 },
  ],
  pen: { 0: [38.6, 7.4], 1: "M18.94 31.67 L12.8 24 L18.94 16.33", 2: "M29.06 16.33 L35.2 24 L29.06 31.67" },
};
