import { solid } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6A3DD6" };
const A = { base: "#FFB020", shade: "#D98A00" };
// The letters f and x as fat shapes (no text); f leans a little.
const F = "M10.5 15 A11 11 0 0 1 21.5 4 A3.5 3.5 0 0 1 21.5 11 A4 4 0 0 0 17.5 15 L17.5 19 L18 19 A3.5 3.5 0 0 1 18 26 L17.5 26 L17.5 37.5 A3.5 3.5 0 0 1 10.5 37.5 L10.5 26 L8 26 A3.5 3.5 0 0 1 8 19 L10.5 19 Z";
const X = "M26.67 28.42 A3.5 3.5 0 0 1 31.62 23.47 L34.8 26.65 L37.98 23.47 A3.5 3.5 0 0 1 42.93 28.42 L39.75 31.6 L42.93 34.78 A3.5 3.5 0 0 1 37.98 39.73 L34.8 36.55 L31.62 39.73 A3.5 3.5 0 0 1 26.67 34.78 L29.85 31.6 Z";
const LEAN = "translate(3.4 0) skewX(-8)";
export default {
  name: "function-fx", label: "Function", group: "Code & git", story: "f sways, x pops out", color: C.base, accent: A.base,
  body: "ui", size: 0.7,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="f"><g transform="${LEAN}">${solid(F, C, 1.6)}</g></g>
  <g data-part="x">${solid(X, A, 1.6)}</g>
</svg>`,
  glyph: `
  <g data-part="f"><path d="${F}" transform="${LEAN}"/></g><path data-part="x" class="t2" d="${X}"/>`,
  line: `
  <g data-part="f"><path class="s" d="${F}" transform="${LEAN}"/></g><path data-part="x" class="s ac" d="${X}"/>`,
  parts: { f: null, x: null },
  glass: { front: ["f"], back: ["x"] },
  motion: [
    { verb: "ring", part: "f", pivot: [14, 41], amp: 9, cycles: 2, tone: "none" },
    { verb: "pop", part: "x", scale: 1.35, delay: 180, sfx: "ping" },
  ],
  pen: { 0: [8.6, 7.2], 1: "M41.98 24.36 L27.67 38.89 M42.04 38.78 L27.51 24.47" },
};
