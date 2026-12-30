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
  pen: { 0: "M24 38.95 L24 19.55", 1: [22.4, 5.6], 2: "M37.05 9.05 L36.96 13 Q36.93 14.07 36.66 15.11 Q36.39 16.15 35.86 17.08 L35.75 17.27 Q35.22 18.2 34.46 18.96 Q33.7 19.72 32.72 20.16 L31.85 20.54 Q30 21.37 27.97 21.41 L26.21 21.44 Q23.4 21.5 20.59 21.41 L19.81 21.39 Q17.79 21.33 15.96 20.46 L15.2 20.09 Q14.13 19.59 13.33 18.72 L13.25 18.64 Q12.52 17.86 12.03 16.9 Q11.53 15.95 11.29 14.91 Q11.04 13.86 11.03 12.79 L10.97 9.05", 3: [23, 5.6] },
};
