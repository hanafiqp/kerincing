import { solid } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6A3DD6" };
const A = { base: "#34C96B", shade: "#22994D" };
// Git family: round nodes (r 7) joined by bands 6.5 wide. Purple is the main line, the accent is the other branch.
const TRUNK = "M15.25 11 L15.25 37 A3.25 3.25 0 0 1 8.75 37 L8.75 11 A3.25 3.25 0 0 1 15.25 11 Z";
const TOP = "M5 11 A7 7 0 1 0 19 11 A7 7 0 1 0 5 11 Z";
const END = "M5 37 A7 7 0 1 0 19 37 A7 7 0 1 0 5 37 Z";
const ARM = "M12 23.75 L27 23.75 A5.75 5.75 0 0 0 32.75 18 L32.75 11 A3.25 3.25 0 0 1 39.25 11 L39.25 18 A12.25 12.25 0 0 1 27 30.25 L12 30.25 A3.25 3.25 0 0 1 12 23.75 Z"; // leaves the main line, turns up
const TIP = "M29 11 A7 7 0 1 0 43 11 A7 7 0 1 0 29 11 Z";
export default {
  name: "git-branch", label: "Git branch", group: "Code & git", story: "A new branch grows off the line", color: C.base, accent: A.base,
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="branch">${solid(ARM, A, 1.6)}${solid(TIP, A, 1.6)}<circle cx="36" cy="11" r="2.8" fill="#fff"/></g>
  <g data-part="trunk">${solid(TRUNK, C, 1.6)}${solid(TOP, C, 1.6)}<circle cx="12" cy="11" r="2.8" fill="#fff"/>
    <g data-part="end">${solid(END, C, 1.6)}<circle cx="12" cy="37" r="2.8" fill="#fff"/></g></g>
</svg>`,
  glyph: `
  <g data-part="branch"><path d="${ARM}"/><path d="${TIP}"/><circle class="ko" cx="36" cy="11" r="2.8"/></g>
  <g data-part="trunk"><path d="${TRUNK}"/><path d="${TOP}"/><circle class="ko" cx="12" cy="11" r="2.8"/><g data-part="end"><path d="${END}"/><circle class="ko" cx="12" cy="37" r="2.8"/></g></g>`,
  line: `
  <g data-part="branch"><path class="s ac" d="${ARM}"/><path class="s ac" d="${TIP}"/></g>
  <g data-part="trunk"><path class="s" d="${TRUNK}"/><path class="s" d="${TOP}"/><path data-part="end" class="s" d="${END}"/></g>`,
  parts: { branch: null, trunk: null, end: "trunk" },
  glass: { front: ["trunk"], back: ["branch"] },
  motion: [
    { verb: "pop", part: "branch", scale: 0.1, origin: "8% 85%", sfx: "split" },
  ],
  pen: { 0: "M36.07 9.05 L35.74 18.74 Q35.68 20.36 34.98 21.83 Q34.28 23.29 33.11 24.41 L32.8 24.7 Q31.93 25.53 30.86 26.04 L30.76 26.09 Q29.78 26.56 28.72 26.77 Q27.65 26.98 26.57 26.98 L10.05 27", 1: [23, 6.2], 2: "M12 38.95 L12 9.05", 3: [23, 6.2] },
};
