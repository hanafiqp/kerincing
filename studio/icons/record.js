import { solid, gloss } from "./kit.js";
const C = { base: "#FF3B5C", shade: "#D61F42", light: "#FFDDE3" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Same circle drawn the other way round: inside another disc it cuts a hole (nonzero fill).
const hole = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} Z`;
// Record button: a ring with the red dot inside it.
const RING = `${disc(24, 24, 19.5)} ${hole(24, 24, 14.5)}`;
const DOT = disc(24, 24, 9.5);
export default {
  name: "record", label: "Record", group: "Media controls", story: "Red dot pulses: recording", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(RING, C, 1.6)}
  <g data-part="dot">${solid(DOT, C, 1.4)}
    <path class="hl" d="M18.5 22.5 A6 6 0 0 1 22.5 18.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <path d="${RING}"/>
  <path data-part="dot" d="${DOT}"/>`,
  line: `
  <path class="s" d="${RING}"/>
  <path data-part="dot" class="s" d="${DOT}"/>`,
  parts: { dot: null },
  motion: [{ verb: "pop", part: "dot", scale: 1.25, beats: 2, gap: 160, sfx: "rec" }],
  pen: { 0: [38.6, 7.3, "M7.06 22.88 L7.07 22.81 Q7.13 21.91 7.29 21.03 Q7.44 20.14 7.73 19.29 L8.15 18.02 Q8.43 17.17 8.84 16.37 L8.87 16.3 Q9.24 15.56 9.68 14.87 Q10.12 14.18 10.66 13.56 L11.74 12.31 Q12.27 11.69 12.9 11.15 Q13.52 10.62 14.19 10.14 L14.25 10.1 Q14.99 9.59 15.79 9.18 L16.99 8.58 Q17.79 8.18 18.64 7.89 Q19.49 7.61 20.37 7.42 Q21.24 7.22 22.14 7.16 L22.81 7.11 Q24.37 7 25.93 7.18 L26.6 7.26 Q27.49 7.36 28.36 7.59 L28.43 7.61 Q29.22 7.82 29.99 8.11 Q30.76 8.4 31.48 8.8 L32.92 9.6 Q33.64 10 34.29 10.49 Q34.95 10.99 35.55 11.56 L35.6 11.61 Q36.26 12.22 36.82 12.92 L37.65 13.97 Q38.21 14.67 38.66 15.45 Q39.12 16.22 39.48 17.04 Q39.85 17.86 40.1 18.72 L40.47 20.01 Q40.71 20.88 40.83 21.77 L40.84 21.84 Q40.95 22.65 40.97 23.48 Q41 24.3 40.94 25.12 L40.93 25.19 Q40.87 26.09 40.71 26.97 Q40.56 27.86 40.27 28.71 L39.85 29.98 Q39.57 30.83 39.16 31.63 L39.13 31.7 Q38.76 32.44 38.32 33.13 Q37.88 33.82 37.34 34.44 L36.26 35.69 Q35.73 36.31 35.1 36.85 Q34.48 37.38 33.81 37.86 L33.75 37.9 Q33.01 38.41 32.21 38.82 L31.01 39.42 Q30.21 39.82 29.36 40.11 Q28.51 40.39 27.63 40.58 Q26.76 40.78 25.86 40.84 L25.19 40.89 Q23.63 41 22.07 40.82 L21.4 40.74 Q20.51 40.64 19.64 40.41 L19.57 40.39 Q18.78 40.18 18.01 39.89 Q17.24 39.6 16.52 39.2 L15.08 38.4 Q14.36 38 13.71 37.51 Q13.05 37.01 12.45 36.44 L12.4 36.39 Q11.74 35.78 11.18 35.08 L10.35 34.03 Q9.79 33.33 9.34 32.55 Q8.88 31.78 8.52 30.96 Q8.15 30.14 7.9 29.28 L7.53 27.99 Q7.29 27.12 7.17 26.23 L7.16 26.16 Q7.05 25.35 7.03 24.52 Q7 23.7 7.06 22.88 Z"] },
};
