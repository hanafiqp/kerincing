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
    { verb: "open", part: "bar", hinge: [4, 24], mode: "fold", axis: "x", fold: 0.18, hold: 120, sfx: "swipe", sfxAt: 260 },
    { verb: "pop", part: "letter", scale: 0.92, delay: 440, tone: "none" },
  ],
  pen: { 0: "M34.2 8.99 L21.5 9 Q19.78 9 18.12 9.45 L17.88 9.51 Q16.46 9.89 15.33 10.81 L15.05 11.04 Q14.2 11.74 13.64 12.69 Q13.07 13.63 12.8 14.7 Q12.54 15.76 12.59 16.86 Q12.64 17.96 13.11 18.96 L13.42 19.61 Q14.2 21.26 15.67 22.34 L16.04 22.62 Q17.13 23.43 18.46 23.71 Q19.78 24 21.13 24 L27.91 24.05 Q28.93 24.06 29.92 24.32 L30.01 24.35 Q30.91 24.59 31.72 25.06 Q32.53 25.52 33.17 26.2 L33.36 26.4 Q34.2 27.28 34.69 28.38 L34.73 28.46 Q35.27 29.65 35.36 30.95 L35.37 31.04 Q35.46 32.25 35.15 33.42 Q34.83 34.58 34.1 35.55 L33.83 35.91 Q32.82 37.24 31.34 38.01 Q29.85 38.77 28.18 38.8 L13.8 39.05", 1: "M42.7 24 L5.3 24" },
};
