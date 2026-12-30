import { solid } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6A3DD6" };
const A = { base: "#34C96B", shade: "#22994D" };
// Git family: one big node on the line.
const LINE = "M7.5 20.5 L40.5 20.5 A3.5 3.5 0 0 1 40.5 27.5 L7.5 27.5 A3.5 3.5 0 0 1 7.5 20.5 Z";
const NODE = "M11 24 A13 13 0 1 0 37 24 A13 13 0 1 0 11 24 Z";
export default {
  name: "git-commit", label: "Git commit", group: "Code & git", story: "A commit slides along, clicks home", color: C.base, accent: A.base,
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(LINE, C, 1.6)}
  <g data-part="node">${solid(NODE, A, 1.6)}<circle cx="24" cy="24" r="5" fill="#fff"/></g>
</svg>`,
  glyph: `
  <path d="${LINE}"/>
  <g data-part="node"><path class="gap" d="${NODE}"/><path d="${NODE}"/><circle class="ko" cx="24" cy="24" r="5"/></g>`,
  line: `
  <path class="s" d="${LINE}"/>
  <g data-part="node"><path class="s ac" d="${NODE}"/><circle class="s lt" cx="24" cy="24" r="5"/></g>`,
  parts: { node: null },
  glass: { front: ["node"] },
  motion: [
    { verb: "slide", part: "node", by: [-9, 0], hold: 80, material: "switch", sfx: "ping" },
    { verb: "pop", part: "node", scale: 1.12, delay: 420, sfx: "none" },
  ],
  pen: { 0: "M42.7 24 L5.3 24", 1: [48.2, 6.2] },
};
