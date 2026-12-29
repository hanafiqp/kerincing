import { solid } from "./kit.js";
const C = { base: "#E0457B", shade: "#B82A5C", light: "#FFD9E6", bar: "#FFC83D", barShade: "#DB9E0F" };
// A fat S with a bar straight through its middle.
const S = "M31 4.5 A4.5 4.5 0 0 1 31 13.5 H20 A3 3 0 0 0 20 19.5 H28 A12 12 0 0 1 28 43.5 H17 A4.5 4.5 0 0 1 17 34.5 H28 A3 3 0 0 0 28 28.5 H20 A12 12 0 0 1 20 4.5 Z";
const BAR = "M7 21 H41 A3 3 0 0 1 41 27 H7 A3 3 0 0 1 7 21 Z";
export default {
  name: "text-strikethrough", label: "Strikethrough", group: "Text format", story: "A bar swipes right through the S", color: C.base, accent: C.bar,
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="letter">${solid(S, C)}<rect class="hl" x="17" y="6.6" width="9" height="1.6" rx=".8" fill="#fff" opacity=".4"/></g>
  <g data-part="bar">${solid(BAR, { base: C.bar, shade: C.barShade }, 1.4)}</g>
</svg>`,
  glyph: `
  <g data-part="letter"><path d="${S}"/></g>
  <g data-part="bar"><path class="gap" d="${BAR}"/><path d="${BAR}"/></g>`,
  line: `
  <g data-part="letter"><path class="s" d="${S}"/></g>
  <g data-part="bar"><path class="s ac" d="${BAR}"/></g>`,
  parts: { letter: null, bar: null },
  glass: { front: ["bar"], back: ["letter"] },
  // The bar pulls back to its left end, then swipes across and knocks the letter.
  motion: [
    { verb: "open", part: "bar", hinge: [4, 24], mode: "fold", axis: "x", fold: 0.18, hold: 120, sfx: "swoosh", sfxAt: 260 },
    { verb: "pop", part: "letter", scale: 0.92, delay: 440, tone: "none" },
  ],
};
