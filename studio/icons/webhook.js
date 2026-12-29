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
};
