import { solid } from "./kit.js";
const C = { base: "#F2B233", shade: "#C98A12", light: "#FFF3D1", hand: "#6B4407" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Hunter pocket watch: gold case with a bow ring and crown at 12, a front lid hinged at 9 o'clock.
// The lid has a small window (a half-hunter). Pressing the crown springs the lid; it flips out to the left and shows the whole face.
const CASE = disc(24, 28, 15);
const FACE = disc(24, 28, 11.5);
// Inner circle wound the other way, so it cuts a window in the lid (half-hunter): the hands show through.
const hole = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 1 ${cx + r} ${cy} A${r} ${r} 0 1 1 ${cx - r} ${cy} Z`;
const LID = `${CASE} ${hole(24, 28, 7.6)}`;
const BOW_O = disc(24, 7, 3.8), BOW_I = disc(24, 7, 1.9);
const CROWN = `x="20.8" y="9.5" width="6.4" height="5" rx="1.6"`;
export default {
  name: "pocket-watch", label: "Pocket watch", group: "Time", story: "Crown clicks, lid flips, hand ticks", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BOW_O} ${BOW_I}" fill="${C.shade}" fill-rule="evenodd"/>
  <g data-part="crown"><rect ${CROWN} fill="${C.shade}"/></g>
  ${solid(CASE, C)}
  <path d="${FACE}" fill="${C.light}"/>
  ${[0, 90, 180, 270].map((a) => `<rect class="dt" x="23.1" y="18.2" width="1.8" height="2.6" rx=".9" fill="${C.shade}" transform="rotate(${a} 24 28)"/>`).join("")}
  <path d="M24 28 L28.5 30.6" stroke="${C.hand}" stroke-width="2.4" stroke-linecap="round"/>
  <path data-part="hand" d="M24 28 V19.6" stroke="${C.hand}" stroke-width="2" stroke-linecap="round"/>
  <circle cx="24" cy="28" r="1.9" fill="${C.hand}"/>
  <g data-part="lid"><path class="sh" d="${LID}" fill="${C.shade}" transform="translate(0 1)"/><path d="${LID}" fill="${C.base}"/>
    ${[0, 60, 120, 180, 240, 300].map((a) => `<circle class="dt" cx="24" cy="16.9" r="1.1" fill="${C.shade}" transform="rotate(${a} 24 28)"/>`).join("")}
    <path class="hl" d="M13.5 23.5 A11 11 0 0 1 19 17.5" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2" stroke-linecap="round"/></g>
  <path data-part="lidIn" d="${LID}" fill="${C.shade}" opacity="0"/>
</svg>`,
  glyph: `
  <path d="${BOW_O}"/><path class="ko" d="${BOW_I}"/>
  <g data-part="crown"><rect ${CROWN}/></g>
  <path d="${CASE}"/><path class="ko" d="${FACE}"/>
  <rect x="23" y="26.8" width="2.4" height="6" rx="1.2" transform="rotate(-60 24 28)"/>
  <rect data-part="hand" x="23" y="19.2" width="2" height="9.8" rx="1"/>
  <g data-part="lid"><path class="gap" d="${LID}"/><path d="${LID}"/></g>
  <path data-part="lidIn" d="${LID}" opacity="0"/>`,
  line: `
  <circle cx="24" cy="7" r="2.8"/>
  <g data-part="crown"><rect class="s" ${CROWN}/></g>
  <path class="s" d="${CASE}"/><path class="s lt" d="${FACE}"/>
  <path d="M24 28 L28 30.3"/><path data-part="hand" d="M24 28 V20.5"/><circle class="dot" cx="24" cy="28" r="2"/>
  <g data-part="lid"><path class="s" d="${LID}"/></g>
  <path data-part="lidIn" class="s" d="${LID}" opacity="0"/>`,
  parts: { crown: null, hand: null, lid: null, lidIn: null },
  motion: [
    { verb: "open", part: "lid", hinge: [9, 28], mode: "fold", axis: "x", fold: -0.3, back: "lidIn", pop: "crown", hold: 1100, material: "leather" },
    { verb: "spin", part: "hand", pivot: [24, 28], style: "tick", step: 30, steps: 3, delay: 400 },
  ],
  pen: { 2: [52.4, 6.7], 3: 0, 7: "M12.86 26.45 Q13.02 25.34 13.39 24.29 Q13.76 23.23 14.32 22.27 L14.36 22.21 Q14.89 21.31 15.59 20.53 Q16.28 19.75 17.11 19.12 L17.16 19.07 Q18.05 18.39 19.05 17.9 Q20.06 17.41 21.14 17.13 Q22.22 16.84 23.33 16.78 Q24.45 16.71 25.55 16.86 Q26.66 17.02 27.71 17.39 Q28.77 17.76 29.73 18.32 L29.79 18.36 Q30.69 18.89 31.47 19.59 Q32.25 20.28 32.88 21.11 L32.93 21.16 Q33.61 22.05 34.1 23.05 Q34.59 24.06 34.87 25.14 Q35.16 26.22 35.22 27.33 Q35.29 28.45 35.14 29.55 Q34.98 30.66 34.61 31.71 Q34.24 32.77 33.68 33.73 L33.64 33.79 Q33.11 34.69 32.41 35.47 Q31.72 36.25 30.89 36.88 L30.84 36.93 Q29.95 37.61 28.95 38.1 Q27.94 38.59 26.86 38.87 Q25.78 39.16 24.67 39.22 Q23.55 39.29 22.45 39.14 Q21.34 38.98 20.29 38.61 Q19.23 38.24 18.27 37.68 L18.21 37.64 Q17.31 37.11 16.53 36.41 Q15.75 35.72 15.12 34.89 L15.07 34.84 Q14.39 33.95 13.9 32.95 Q13.41 31.94 13.13 30.86 Q12.84 29.78 12.78 28.67 Q12.71 27.55 12.86 26.45 Z", 8: "M12.86 26.45 Q13.02 25.34 13.39 24.29 Q13.76 23.23 14.32 22.27 L14.36 22.21 Q14.89 21.31 15.59 20.53 Q16.28 19.75 17.11 19.12 L17.16 19.07 Q18.05 18.39 19.05 17.9 Q20.06 17.41 21.14 17.13 Q22.22 16.84 23.33 16.78 Q24.45 16.71 25.55 16.86 Q26.66 17.02 27.71 17.39 Q28.77 17.76 29.73 18.32 L29.79 18.36 Q30.69 18.89 31.47 19.59 Q32.25 20.28 32.88 21.11 L32.93 21.16 Q33.61 22.05 34.1 23.05 Q34.59 24.06 34.87 25.14 Q35.16 26.22 35.22 27.33 Q35.29 28.45 35.14 29.55 Q34.98 30.66 34.61 31.71 Q34.24 32.77 33.68 33.73 L33.64 33.79 Q33.11 34.69 32.41 35.47 Q31.72 36.25 30.89 36.88 L30.84 36.93 Q29.95 37.61 28.95 38.1 Q27.94 38.59 26.86 38.87 Q25.78 39.16 24.67 39.22 Q23.55 39.29 22.45 39.14 Q21.34 38.98 20.29 38.61 Q19.23 38.24 18.27 37.68 L18.21 37.64 Q17.31 37.11 16.53 36.41 Q15.75 35.72 15.12 34.89 L15.07 34.84 Q14.39 33.95 13.9 32.95 Q13.41 31.94 13.13 30.86 Q12.84 29.78 12.78 28.67 Q12.71 27.55 12.86 26.45 Z" },
};
