import { solid } from "./kit.js";
const C = { base: "#EC4899", shade: "#C02C78" };
const OPEN = "M19 11.5 A2 2 0 0 0 17 13.5 L17 17.96 A7.5 7.5 0 0 1 13.91 24.03 L13.95 24 L13.91 23.97 A7.5 7.5 0 0 1 17 30.04 L17 34.5 A2 2 0 0 0 19 36.5 A3.5 3.5 0 0 1 19 43.5 A9 9 0 0 1 10 34.5 L10 30.04 A0.5 0.5 0 0 0 9.79 29.63 L5.94 26.83 A3.5 3.5 0 0 1 5.94 21.17 L9.79 18.37 A0.5 0.5 0 0 0 10 17.96 L10 13.5 A9 9 0 0 1 19 4.5 A3.5 3.5 0 0 1 19 11.5 Z"; // the nib points out to the left
const CLOSE = "M29 4.5 A9 9 0 0 1 38 13.5 L38 17.96 A0.5 0.5 0 0 0 38.21 18.37 L42.06 21.17 A3.5 3.5 0 0 1 42.06 26.83 L38.21 29.63 A0.5 0.5 0 0 0 38 30.04 L38 34.5 A9 9 0 0 1 29 43.5 A3.5 3.5 0 0 1 29 36.5 A2 2 0 0 0 31 34.5 L31 30.04 A7.5 7.5 0 0 1 34.09 23.97 L34.05 24 L34.09 24.03 A7.5 7.5 0 0 1 31 17.96 L31 13.5 A2 2 0 0 0 29 11.5 A3.5 3.5 0 0 1 29 4.5 Z";
export default {
  name: "code-braces", label: "Code braces", group: "Code & git", story: "Braces hop in, one after the other", color: C.base,
  body: "ui", size: 1.2,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="open">${solid(OPEN, C, 1.6)}</g>
  <g data-part="close">${solid(CLOSE, C, 1.6)}</g>
</svg>`,
  glyph: `
  <path data-part="open" d="${OPEN}"/><path data-part="close" d="${CLOSE}"/>`,
  line: `
  <path data-part="open" class="s" d="${OPEN}"/><path data-part="close" class="s" d="${CLOSE}"/>`,
  parts: { open: null, close: null },
  glass: { front: ["open"], back: ["close"] },
  motion: [
    { verb: "pop", part: "open", scale: 1.2, sfx: "pair" },
    { verb: "pop", part: "close", scale: 1.2, delay: 170, sfx: "none" },
  ],
  pen: { 0: "M19 8 A5.5 5.5 0 0 0 13.5 13.5 V18 A4 4 0 0 1 11.8 21.2 L8 24 L11.8 26.8 A4 4 0 0 1 13.5 30 V34.5 A5.5 5.5 0 0 0 19 40", 1: "M29 8 A5.5 5.5 0 0 1 34.5 13.5 V18 A4 4 0 0 0 36.2 21.2 L40 24 L36.2 26.8 A4 4 0 0 0 34.5 30 V34.5 A5.5 5.5 0 0 1 29 40" },
};
