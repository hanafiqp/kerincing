import { solid } from "./kit.js";
const C = { base: "#3B82F6", shade: "#2563C9" };
// A fat chevron each side: bands with round ends.
const LT = "M19.44 14.23 L13.09 24 L19.44 33.77 A4.1 4.1 0 0 1 12.56 38.23 L4.76 26.23 A4.1 4.1 0 0 1 4.76 21.77 L12.56 9.77 A4.1 4.1 0 0 1 19.44 14.23 Z";
const GT = "M35.44 9.77 L43.24 21.77 A4.1 4.1 0 0 1 43.24 26.23 L35.44 38.23 A4.1 4.1 0 0 1 28.56 33.77 L34.91 24 L28.56 14.23 A4.1 4.1 0 0 1 35.44 9.77 Z";
export default {
  name: "code-brackets", label: "Code brackets", group: "Code & git", story: "Brackets squeeze in, spring apart", color: C.base,
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="lt">${solid(LT, C, 1.6)}</g>
  <g data-part="gt">${solid(GT, C, 1.6)}</g>
</svg>`,
  glyph: `
  <path data-part="lt" d="${LT}"/><path data-part="gt" d="${GT}"/>`,
  line: `
  <path data-part="lt" class="s" d="${LT}"/><path data-part="gt" class="s" d="${GT}"/>`,
  parts: { lt: null, gt: null },
  glass: { front: ["lt"], back: ["gt"] },
  motion: [
    { verb: "slide", part: "lt", by: [4, 0], hold: 60, material: "switch", sfx: "pair" },
    { verb: "slide", part: "gt", by: [-4, 0], hold: 60, material: "none" },
  ],
  pen: { 0: "M17.49 38.3 L8.2 24 L17.49 9.7", 1: "M30.51 9.7 L39.8 24 L30.51 38.3" },
};
