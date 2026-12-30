import { solid } from "./kit.js";
const C = { base: "#EC4899", shade: "#C02C78" };
const A = { base: "#5B6CFF", shade: "#3D4CD1" };
// Three hooks in a ring: each starts at one corner and curls round the next.
const UP = "M11.99 29.18 L13.24 13.92 A10.8 10.8 0 0 1 33.76 10.18 A2.8 2.8 0 0 1 28.7 12.58 A5.2 5.2 0 0 0 18.82 14.38 L17.57 29.64 A2.8 2.8 0 0 1 11.99 29.18 Z";
const RIGHT = "M27.43 13.84 L39.78 22.89 A10.8 10.8 0 0 1 32.23 42.34 A2.8 2.8 0 0 1 32.84 36.77 A5.2 5.2 0 0 0 36.47 27.4 L24.12 18.36 A2.8 2.8 0 0 1 27.43 13.84 Z";
const LEFT = "M32.6 35.07 L19.2 41.37 A10.8 10.8 0 0 1 5.73 25.43 A2.8 2.8 0 0 1 10.33 28.63 A5.2 5.2 0 0 0 16.81 36.31 L30.22 30 A2.8 2.8 0 0 1 32.6 35.07 Z";
export default {
  name: "webhook", label: "Webhook", group: "Build & deploy", story: "A call passes from hook to hook", color: C.base, accent: A.base,
  body: "ui", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="left">${solid(LEFT, C, 1.4)}</g><g data-part="right">${solid(RIGHT, C, 1.4)}</g>
  <g data-part="up">${solid(UP, A, 1.4)}</g>
</svg>`,
  glyph: `
  <path data-part="left" d="${LEFT}"/><path data-part="right" d="${RIGHT}"/><path data-part="up" d="${UP}"/>`,
  line: `
  <path data-part="left" class="s" d="${LEFT}"/><path data-part="right" class="s" d="${RIGHT}"/><path data-part="up" class="s ac" d="${UP}"/>`,
  parts: { left: null, right: null, up: null },
  glass: { front: ["up"] },
  motion: [
    { verb: "pop", part: "up", scale: 1.18 },
    { verb: "pop", part: "right", scale: 1.18, delay: 150, tone: "none", sfx: "click" },
    { verb: "pop", part: "left", scale: 1.18, delay: 300, tone: "none", sfx: "click" },
  ],
  pen: { 0: "M32.77 31.9 L18.49 38.58 Q17.4 39.1 16.21 39.34 L16.11 39.37 Q15.03 39.59 13.93 39.5 Q12.84 39.41 11.85 38.92 L11.17 38.59 Q9.5 37.77 8.4 36.27 L8.28 36.1 Q7.18 34.6 6.9 32.77 Q6.62 30.93 7.23 29.17 L8.46 25.59", 1: "M24.57 15.21 L37.67 24.84 Q38.64 25.56 39.43 26.48 L39.5 26.56 Q40.21 27.4 40.65 28.41 Q41.1 29.41 41.14 30.51 L41.18 31.27 Q41.26 33.12 40.47 34.8 L40.37 35 Q39.58 36.68 38.1 37.8 Q36.63 38.92 34.79 39.23 L31.07 39.87", 2: "M14.66 30.85 L16.01 14.7 Q16.11 13.5 16.49 12.35 L16.52 12.24 Q16.86 11.2 17.49 10.3 Q18.11 9.4 19.02 8.78 L19.65 8.36 Q21.19 7.32 23.03 7.12 L23.25 7.09 Q25.09 6.89 26.82 7.56 Q28.55 8.23 29.77 9.62 L32.26 12.47" },
};
