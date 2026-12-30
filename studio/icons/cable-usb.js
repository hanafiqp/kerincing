import { solid, gloss } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#CF6118", light: "#FFE7D6", steel: "#CBD3DD", hole: "#6B7788" };
// A USB cable: the big plug with its two square holes, the cable looping round to a small plug at the other end.
const GRIP = "M8 16.5 H24 A3 3 0 0 1 27 19.5 V26 A7 7 0 0 1 20 33 H12 A7 7 0 0 1 5 26 V19.5 A3 3 0 0 1 8 16.5 Z";
const TIP = "M10.5 4 H21.5 A2 2 0 0 1 23.5 6 V17 H8.5 V6 A2 2 0 0 1 10.5 4 Z";
const GRIP2 = "M33 13 H40.5 A2.5 2.5 0 0 1 43 15.5 V22.5 A4 4 0 0 1 39 26.5 H34.5 A4 4 0 0 1 30.5 22.5 V15.5 A2.5 2.5 0 0 1 33 13 Z";
const TIP2 = "M34.7 6 H38.8 A1.5 1.5 0 0 1 40.3 7.5 V14 H33.2 V7.5 A1.5 1.5 0 0 1 34.7 6 Z";
const CORD = "M13.2 26 V34 A10 10 0 0 0 23.2 44 H29.5 A10 10 0 0 0 39.5 34 V25.5 H34 V34 A4.5 4.5 0 0 1 29.5 38.5 H23.2 A4.5 4.5 0 0 1 18.7 34 V26 Z";
const HOLES = [11.2, 17.2].map((x) => `x="${x}" y="8" width="3.6" height="4" rx=".8"`);
export default {
  name: "cable-usb", label: "USB cable", group: "AI & hardware", story: "Plug pushes in with a click", color: C.base,
  body: "plastic", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${CORD}" fill="${C.shade}"/><path d="${TIP2}" fill="${C.steel}"/>${solid(GRIP2, C, 1.2)}
  <g data-part="plug"><path d="${TIP}" fill="${C.steel}"/>${HOLES.map((h) => `<rect ${h} fill="${C.hole}"/>`).join("")}
    ${solid(GRIP, C, 1.4)}${gloss(9, 18.4, 8)}</g>
</svg>`,
  glyph: `
  <path d="${CORD}"/><path d="${TIP2}"/><path class="gap" d="${GRIP2}"/><path d="${GRIP2}"/>
  <g data-part="plug"><path d="${TIP}"/>${HOLES.map((h) => `<rect class="ko" ${h}/>`).join("")}<path class="gap" d="${GRIP}"/><path d="${GRIP}"/></g>`,
  line: `
  <path class="s" d="${CORD}"/><path class="s lt" d="${TIP2}"/><path class="s" d="${GRIP2}"/>
  <g data-part="plug"><path class="s lt" d="${TIP}"/><circle class="dot" cx="13" cy="10.5" r="1.6"/><circle class="dot" cx="19" cy="10.5" r="1.6"/>
    <path class="s" d="${GRIP}"/></g>`,
  parts: { plug: null },
  glass: { front: ["plug"] },
  motion: [
    { verb: "slide", sfx: "click", sfxAt: 90, part: "plug", by: [0, -3.5], hold: 420, material: "switch" },
    { verb: "pop", sfx: "success", part: "plug", scale: 1.04, delay: 760, tone: "none" },
  ],
  pen: { 0: "M15.94 27.26 L16.05 34.21 Q16.07 35.28 16.41 36.3 Q16.75 37.31 17.39 38.17 L17.51 38.34 Q18.15 39.2 19.02 39.83 Q19.89 40.45 20.9 40.79 Q21.92 41.13 22.99 41.15 L28.73 41.23 Q29.7 41.25 30.66 41.09 Q31.62 40.93 32.49 40.53 Q33.37 40.13 34.11 39.51 Q34.85 38.89 35.4 38.1 Q35.95 37.31 36.22 36.38 L36.33 35.98 Q36.72 34.64 36.73 33.26 L36.75 26.79", 3: [3.8, 5.6], 6: [20.6, 5.6] },
};
