import { solid } from "./kit.js";
const C = { base: "#06B6D4", shade: "#0889A3" };
const A = { base: "#FF7A45", shade: "#D9541F" };
// (x): two round brackets hold a handwritten x.
const L = "M16.09 9.41 A21 21 0 0 0 16.09 38.59 A3 3 0 0 1 11.78 42.76 A27 27 0 0 1 11.78 5.24 A3 3 0 0 1 16.09 9.41 Z";
const R = "M36.22 5.24 A27 27 0 0 1 36.22 42.76 A3 3 0 0 1 31.91 38.59 A21 21 0 0 0 31.91 9.41 A3 3 0 0 1 36.22 5.24 Z";
const X = "M27.6 14.2 A3 3 0 0 1 32.4 17.8 L27.54 24.28 L29.35 27.69 A0.2 0.2 0 0 0 29.53 27.8 L31.2 27.8 A3 3 0 0 1 31.2 33.8 L29.53 33.8 A6.2 6.2 0 0 1 24.05 30.5 L23.56 29.58 L20.4 33.8 A3 3 0 0 1 15.6 30.2 L20.46 23.72 L18.65 20.31 A0.2 0.2 0 0 0 18.47 20.2 L16.8 20.2 A3 3 0 0 1 16.8 14.2 L18.47 14.2 A6.2 6.2 0 0 1 23.95 17.5 L24.44 18.42 Z";
export default {
  name: "variable-x", label: "Variable", group: "Code & git", story: "x spins round to a new value", color: C.base, accent: A.base,
  body: "ui", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(L, C, 1.6)}${solid(R, C, 1.6)}
  <g data-part="x">${solid(X, A, 1.4)}</g>
</svg>`,
  glyph: `
  <path d="${L}"/><path d="${R}"/><path data-part="x" class="t2" d="${X}"/>`,
  line: `
  <path class="s" d="${L}"/><path class="s" d="${R}"/><path data-part="x" class="s ac" d="${X}"/>`,
  parts: { x: null },
  motion: [
    { verb: "spin", part: "x", pivot: [24, 24], turns: 1, duration: 520, sound: "whirr", sfx: "ping" },
  ],
  pen: { 0: "M14.9 41.96 L12.37 38.71 Q10.98 36.94 9.95 34.93 Q8.92 32.93 8.28 30.77 Q7.64 28.61 7.42 26.37 Q7.2 24.13 7.4 21.89 Q7.59 19.65 8.21 17.48 Q8.82 15.31 9.83 13.3 Q10.84 11.29 12.21 9.5 L14.89 6.03", 1: "M33.1 6.04 L35.63 9.29 Q37.02 11.06 38.05 13.07 Q39.08 15.07 39.72 17.23 Q40.36 19.39 40.58 21.63 Q40.8 23.87 40.6 26.11 Q40.41 28.35 39.79 30.52 Q39.18 32.69 38.17 34.7 Q37.16 36.71 35.79 38.5 L33.11 41.97", 2: "M30 16 L18 32 M16.8 17.2 H18.5 C20.5 17.2 21 18.2 21.7 19.4 L26.5 28.9 C27.3 30.2 28 30.8 29.5 30.8 H31.2" },
};
