import { solid } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6A3DD6" };
const A = { base: "#34C96B", shade: "#22994D" };
// Git family: one node below, two copies above.
const STEM = "M27.25 21.5 L27.25 37 A3.25 3.25 0 0 1 20.75 37 L20.75 21.5 A3.25 3.25 0 0 1 27.25 21.5 Z";
const ROOT = "M17 37 A7 7 0 1 0 31 37 A7 7 0 1 0 17 37 Z";
const FORK = "M14.25 11 L14.25 13 A5.25 5.25 0 0 0 19.5 18.25 L28.5 18.25 A5.25 5.25 0 0 0 33.75 13 L33.75 11 A3.25 3.25 0 0 1 40.25 11 L40.25 13 A11.75 11.75 0 0 1 28.5 24.75 L19.5 24.75 A11.75 11.75 0 0 1 7.75 13 L7.75 11 A3.25 3.25 0 0 1 14.25 11 Z";
const LEFT = "M4 11 A7 7 0 1 0 18 11 A7 7 0 1 0 4 11 Z";
const RIGHT = "M30 11 A7 7 0 1 0 44 11 A7 7 0 1 0 30 11 Z";
export default {
  name: "git-fork", label: "Git fork", group: "Code & git", story: "One line spreads into two", color: C.base, accent: A.base,
  body: "ui", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="root">${solid(STEM, C, 1.6)}${solid(ROOT, C, 1.6)}<circle cx="24" cy="37" r="2.8" fill="#fff"/></g>
  <g data-part="fork">${solid(FORK, A, 1.6)}${solid(LEFT, A, 1.6)}${solid(RIGHT, A, 1.6)}<circle cx="11" cy="11" r="2.8" fill="#fff"/><circle cx="37" cy="11" r="2.8" fill="#fff"/></g>
</svg>`,
  glyph: `
  <g data-part="root"><path d="${STEM}"/><path d="${ROOT}"/><circle class="ko" cx="24" cy="37" r="2.8"/></g>
  <g data-part="fork"><path d="${FORK}"/><path d="${LEFT}"/><path d="${RIGHT}"/><circle class="ko" cx="11" cy="11" r="2.8"/><circle class="ko" cx="37" cy="11" r="2.8"/></g>`,
  line: `
  <g data-part="root"><path class="s" d="${STEM}"/><path class="s" d="${ROOT}"/></g>
  <g data-part="fork"><path class="s ac" d="${FORK}"/><path class="s ac" d="${LEFT}"/><path class="s ac" d="${RIGHT}"/></g>`,
  parts: { root: null, fork: null },
  glass: { front: ["fork"], back: ["root"] },
  motion: [
    { verb: "open", part: "fork", hinge: [24, 21.5], mode: "fold", axis: "x", fold: 0.35, hold: 40, sfx: "split" },
  ],
};
