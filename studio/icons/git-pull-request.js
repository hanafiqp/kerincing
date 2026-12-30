import { solid } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6A3DD6" };
const A = { base: "#34C96B", shade: "#22994D" };
// Git family: round nodes (r 7) joined by bands 6.5 wide. Purple is the main line, the accent is the other branch.
const TRUNK = "M15.25 11 L15.25 37 A3.25 3.25 0 0 1 8.75 37 L8.75 11 A3.25 3.25 0 0 1 15.25 11 Z";
const TOP = "M5 11 A7 7 0 1 0 19 11 A7 7 0 1 0 5 11 Z";
const END = "M5 37 A7 7 0 1 0 19 37 A7 7 0 1 0 5 37 Z";
const ARM = "M32.75 37 L32.75 16 A1.75 1.75 0 0 0 31 14.25 L31 16.8 Q31 18.8 29.49 17.49 L23.51 12.31 Q22 11 23.51 9.69 L29.49 4.51 Q31 3.2 31 5.2 L31 7.75 A8.25 8.25 0 0 1 39.25 16 L39.25 37 A3.25 3.25 0 0 1 32.75 37 Z"; // up from its own node, arrow head at the main line
const TIP = "M29 37 A7 7 0 1 0 43 37 A7 7 0 1 0 29 37 Z";
export default {
  name: "git-pull-request", label: "Pull request", group: "Code & git", story: "The arrow pulls toward the main line", color: C.base, accent: A.base,
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="branch">${solid(ARM, A, 1.6)}${solid(TIP, A, 1.6)}<circle cx="36" cy="37" r="2.8" fill="#fff"/></g>
  <g data-part="trunk">${solid(TRUNK, C, 1.6)}${solid(TOP, C, 1.6)}<circle cx="12" cy="11" r="2.8" fill="#fff"/>
    <g data-part="end">${solid(END, C, 1.6)}<circle cx="12" cy="37" r="2.8" fill="#fff"/></g></g>
</svg>`,
  glyph: `
  <g data-part="branch"><path d="${ARM}"/><path d="${TIP}"/><circle class="ko" cx="36" cy="37" r="2.8"/></g>
  <g data-part="trunk"><path d="${TRUNK}"/><path d="${TOP}"/><circle class="ko" cx="12" cy="11" r="2.8"/><g data-part="end"><path d="${END}"/><circle class="ko" cx="12" cy="37" r="2.8"/></g></g>`,
  line: `
  <g data-part="branch"><path class="s ac" d="${ARM}"/><path class="s ac" d="${TIP}"/></g>
  <g data-part="trunk"><path class="s" d="${TRUNK}"/><path class="s" d="${TOP}"/><path data-part="end" class="s" d="${END}"/></g>`,
  parts: { branch: null, trunk: null, end: "trunk" },
  glass: { front: ["trunk"], back: ["branch"] },
  motion: [
    { verb: "slide", part: "branch", by: [-3.5, 0], hold: 120, material: "whoosh", sfx: "glide" },
    { verb: "pop", part: "trunk", scale: 1.08, delay: 260, sfx: "none" },
  ],
  pen: { 0: "M36 37 V16 A5 5 0 0 0 31 11 H23 M28.8 17 L23 11 L28.8 5", 1: [20.6, 5.6], 2: "M12 38.95 L12 9.05", 3: [23, 5.6] },
};
