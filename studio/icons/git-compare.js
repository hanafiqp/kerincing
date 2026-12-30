import { solid } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6A3DD6" };
const A = { base: "#34C96B", shade: "#22994D" };
// Git family: two branches, each pointing at the other. The second is the first, turned half round.
const ARM1 = "M15.25 11 L15.25 31.5 A2.25 2.25 0 0 0 17.5 33.75 L17.5 31.2 Q17.5 29.2 18.97 30.55 L24.53 35.65 Q26 37 24.53 38.35 L18.97 43.45 Q17.5 44.8 17.5 42.8 L17.5 40.25 A8.75 8.75 0 0 1 8.75 31.5 L8.75 11 A3.25 3.25 0 0 1 15.25 11 Z";
const N1 = "M5 11 A7 7 0 1 0 19 11 A7 7 0 1 0 5 11 Z";
const ARM2 = "M32.75 37 L32.75 16.5 A2.25 2.25 0 0 0 30.5 14.25 L30.5 16.8 Q30.5 18.8 29.03 17.45 L23.47 12.35 Q22 11 23.47 9.65 L29.03 4.55 Q30.5 3.2 30.5 5.2 L30.5 7.75 A8.75 8.75 0 0 1 39.25 16.5 L39.25 37 A3.25 3.25 0 0 1 32.75 37 Z";
const N2 = "M29 37 A7 7 0 1 0 43 37 A7 7 0 1 0 29 37 Z";
export default {
  name: "git-compare", label: "Git compare", group: "Code & git", story: "Two arrows nudge past each other", color: C.base, accent: A.base,
  body: "ui", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="one">${solid(ARM1, C, 1.6)}${solid(N1, C, 1.6)}<circle cx="12" cy="11" r="2.8" fill="#fff"/></g>
  <g data-part="two">${solid(ARM2, A, 1.6)}${solid(N2, A, 1.6)}<circle cx="36" cy="37" r="2.8" fill="#fff"/></g>
</svg>`,
  glyph: `
  <g data-part="one"><path d="${ARM1}"/><path d="${N1}"/><circle class="ko" cx="12" cy="11" r="2.8"/></g>
  <g data-part="two"><path d="${ARM2}"/><path d="${N2}"/><circle class="ko" cx="36" cy="37" r="2.8"/></g>`,
  line: `
  <g data-part="one"><path class="s" d="${ARM1}"/><path class="s" d="${N1}"/></g>
  <g data-part="two"><path class="s ac" d="${ARM2}"/><path class="s ac" d="${N2}"/></g>`,
  parts: { one: null, two: null },
  glass: { front: ["one"], back: ["two"] },
  motion: [
    { verb: "slide", part: "one", by: [0, 3.5], hold: 140, material: "switch", sfx: "swap" },
    { verb: "slide", part: "two", by: [0, -3.5], hold: 140, material: "none", sfx: "none" },
  ],
  pen: { 0: "M12 11 V31.5 A5.5 5.5 0 0 0 17.5 37 H25 M19.2 31 L25 37 L19.2 43", 1: [23, 5.6], 2: "M36 37 V16.5 A5.5 5.5 0 0 0 30.5 11 H23 M28.8 17 L23 11 L28.8 5", 3: [21.2, 5.6] },
};
