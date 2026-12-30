import { solid } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6A3DD6" };
const A = { base: "#34C96B", shade: "#22994D" };
// Git family: round nodes (r 7) joined by bands 6.5 wide. Purple is the main line, the accent is the other branch.
const TRUNK = "M15.25 11 L15.25 37 A3.25 3.25 0 0 1 8.75 37 L8.75 11 A3.25 3.25 0 0 1 15.25 11 Z";
const TOP = "M5 11 A7 7 0 1 0 19 11 A7 7 0 1 0 5 11 Z";
const END = "M5 37 A7 7 0 1 0 19 37 A7 7 0 1 0 5 37 Z";
const ARM = "M36 30.25 L27 30.25 A18.25 18.25 0 0 1 8.75 12 L8.75 11 A3.25 3.25 0 0 1 15.25 11 L15.25 12 A11.75 11.75 0 0 0 27 23.75 L36 23.75 A3.25 3.25 0 0 1 36 30.25 Z"; // peels off the first node, runs to the side node
const TIP = "M29 27 A7 7 0 1 0 43 27 A7 7 0 1 0 29 27 Z";
export default {
  name: "git-merge", label: "Git merge", group: "Code & git", story: "The branch flows into the main line", color: C.base, accent: A.base,
  body: "ui", size: 1.3,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="branch">${solid(ARM, A, 1.6)}${solid(TIP, A, 1.6)}<circle cx="36" cy="27" r="2.8" fill="#fff"/></g>
  <g data-part="trunk">${solid(TRUNK, C, 1.6)}${solid(TOP, C, 1.6)}<circle cx="12" cy="11" r="2.8" fill="#fff"/>
    <g data-part="end">${solid(END, C, 1.6)}<circle cx="12" cy="37" r="2.8" fill="#fff"/></g></g>
</svg>`,
  glyph: `
  <g data-part="branch"><path d="${ARM}"/><path d="${TIP}"/><circle class="ko" cx="36" cy="27" r="2.8"/></g>
  <g data-part="trunk"><path d="${TRUNK}"/><path d="${TOP}"/><circle class="ko" cx="12" cy="11" r="2.8"/><g data-part="end"><path d="${END}"/><circle class="ko" cx="12" cy="37" r="2.8"/></g></g>`,
  line: `
  <g data-part="branch"><path class="s ac" d="${ARM}"/><path class="s ac" d="${TIP}"/></g>
  <g data-part="trunk"><path class="s" d="${TRUNK}"/><path class="s" d="${TOP}"/><path data-part="end" class="s" d="${END}"/></g>`,
  parts: { branch: null, trunk: null, end: "trunk" },
  glass: { front: ["trunk"], back: ["branch"] },
  motion: [
    { verb: "slide", part: "branch", by: [-14, 8], grow: 0.3, hold: 120, material: "whoosh", sfx: "merge" },
    { verb: "pop", part: "end", scale: 1.35, delay: 240, tone: "none", sfx: "none" },
  ],
};
