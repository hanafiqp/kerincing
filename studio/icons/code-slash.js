import { solid } from "./kit.js";
const C = { base: "#3B82F6", shade: "#2563C9" };
const A = { base: "#FFB020", shade: "#D98A00" };
const LT = "M15.39 15.59 L10.77 24 L15.39 32.41 A3.3 3.3 0 0 1 9.61 35.59 L4.11 25.59 A3.3 3.3 0 0 1 4.11 22.41 L9.61 12.41 A3.3 3.3 0 0 1 15.39 15.59 Z";
const GT = "M38.39 12.41 L43.89 22.41 A3.3 3.3 0 0 1 43.89 25.59 L38.39 35.59 A3.3 3.3 0 0 1 32.61 32.41 L37.23 24 L32.61 15.59 A3.3 3.3 0 0 1 38.39 12.41 Z";
const SLASH = "M30.23 10.17 L24.23 39.17 A3.3 3.3 0 0 1 17.77 37.83 L23.77 8.83 A3.3 3.3 0 0 1 30.23 10.17 Z";
export default {
  name: "code-slash", label: "Code", group: "Code & git", story: "Brackets step aside, the slash swings", color: C.base, accent: A.base,
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="lt">${solid(LT, C, 1.6)}</g><g data-part="gt">${solid(GT, C, 1.6)}</g>
  <g data-part="slash">${solid(SLASH, A, 1.6)}</g>
</svg>`,
  glyph: `
  <path data-part="lt" d="${LT}"/><path data-part="gt" d="${GT}"/><path data-part="slash" class="t2" d="${SLASH}"/>`,
  line: `
  <path data-part="lt" class="s" d="${LT}"/><path data-part="gt" class="s" d="${GT}"/><path data-part="slash" class="s ac" d="${SLASH}"/>`,
  parts: { lt: null, gt: null, slash: null },
  glass: { front: ["lt", "gt"], back: ["slash"] },
  motion: [
    { verb: "slide", part: "lt", by: [-3, 0], hold: 260, material: "none", sfx: "pair" },
    { verb: "slide", part: "gt", by: [3, 0], hold: 260, material: "none", sfx: "none" },
    { verb: "ring", part: "slash", pivot: [24, 24], amp: 24, cycles: 1, tone: "tick", delay: 120, sfx: "none" },
  ],
  pen: { 0: "M13.42 35.67 L7 24 L13.42 12.33", 1: "M34.58 12.33 L41 24 L34.58 35.67", 2: "M20.61 40.37 L27.39 7.63" },
};
