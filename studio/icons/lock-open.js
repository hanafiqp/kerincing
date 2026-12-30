import { solid, gloss } from "./kit.js";
const C = { base: "#7BC74D", shade: "#56A02C", light: "#E4F7D6", hole: "#3E7A1E" };
const M = { base: "#B8C2CF", shade: "#8592A3" };
const BODY = "M13 24 H35 A4 4 0 0 1 39 28 V40 A4 4 0 0 1 35 44 H13 A4 4 0 0 1 9 40 V28 A4 4 0 0 1 13 24 Z";
// Open: the shackle is raised; its long left leg stays down behind the body,
// the short right leg hangs free, its tip 5 units above the body.
const SHACKLE = "M15 34 V15 A9 9 0 0 1 33 15 V16.5 A2.25 2.25 0 0 1 28.5 16.5 V15 A4.5 4.5 0 0 0 19.5 15 V34 Z";
const KEYHOLE = "M24 29.4 A2.6 2.6 0 0 1 25.3 34.3 V37 A1.3 1.3 0 0 1 22.7 37 V34.3 A2.6 2.6 0 0 1 24 29.4 Z";
export default {
  name: "lock-open", label: "Unlocked", group: "Interface", story: "Shackle clicks shut, pops open again", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="shackle">${solid(SHACKLE, M, 1.4)}</g>
  <g data-part="case">${solid(BODY, C)}
    <path d="${KEYHOLE}" fill="${C.hole}"/>
    ${gloss(13, 26.5, 10)}</g>
</svg>`,
  glyph: `
  <g data-part="shackle"><path d="${SHACKLE}"/></g>
  <g data-part="case"><path class="gap" d="${BODY}"/><path d="${BODY}"/><path class="ko" d="${KEYHOLE}"/></g>`,
  line: `
  <g data-part="shackle"><path class="s" d="${SHACKLE}"/></g>
  <g data-part="case"><path class="s" d="${BODY}"/><circle class="dot" cx="24" cy="32" r="2.2"/><path d="M24 33 V37"/></g>`,
  parts: { shackle: null, case: null },
  motion: [
    { verb: "slide", part: "shackle", by: [0, 6], hold: 300, material: "switch" },
    { verb: "press", part: "case", depth: 1, delay: 80 },
  ],
  pen: { 0: "M17.25 32.7 L17.26 15.66 Q17.26 14.55 17.52 13.47 L17.55 13.37 Q17.77 12.39 18.29 11.54 Q18.81 10.68 19.57 10.03 L19.66 9.96 Q20.5 9.23 21.53 8.82 Q22.56 8.41 23.67 8.35 Q24.78 8.3 25.85 8.6 Q26.91 8.91 27.82 9.55 L27.91 9.61 Q28.73 10.19 29.33 10.99 Q29.94 11.79 30.28 12.73 Q30.62 13.67 30.67 14.67 L30.82 17.44", 1: [29.6, 6.7] },
};
