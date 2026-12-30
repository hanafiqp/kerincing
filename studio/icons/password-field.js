import { solid, gloss } from "./kit.js";
const C = { base: "#8B5CF6", shade: "#6D3FD6", light: "#EEE5FF" };
// A login password box: four hidden-character dots and a text caret.
// The dots are typed in one by one, then the caret blinks.
const FIELD = "M9 13 H39 A5 5 0 0 1 44 18 V30 A5 5 0 0 1 39 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z";
const DOTS = [11, 18, 25, 32];
const CARET = `x="37.3" y="18" width="2.4" height="12" rx="1.2"`;
export default {
  name: "password-field", label: "Password field", group: "Security", story: "Dots typed in, caret blinks", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FIELD, C, 1.8)}
  ${DOTS.map((x, i) => `<circle data-part="d${i + 1}" cx="${x}" cy="24" r="2.7" fill="${C.light}"/>`).join("")}
  <rect data-part="caret" ${CARET} fill="${C.light}"/>
  ${gloss(9, 15.2, 14)}
</svg>`,
  glyph: `
  <path d="${FIELD}"/>
  ${DOTS.map((x, i) => `<circle data-part="d${i + 1}" class="ko" cx="${x}" cy="24" r="2.7"/>`).join("")}
  <rect data-part="caret" class="ko" ${CARET}/>`,
  line: `
  <path class="s" d="${FIELD}"/>
  ${DOTS.map((x, i) => `<circle data-part="d${i + 1}" class="dot" cx="${x}" cy="24" r="2"/>`).join("")}
  <path data-part="caret" d="M38.5 18.5 V29.5"/>`,
  parts: { d1: null, d2: null, d3: null, d4: null, caret: null },
  motion: [
    { verb: "pop", sfx: "typing", part: "d1", scale: 1.6, tone: "none" },
    { verb: "pop", part: "d2", scale: 1.6, tone: "none", delay: 130 },
    { verb: "pop", part: "d3", scale: 1.6, tone: "none", delay: 260 },
    { verb: "pop", part: "d4", scale: 1.6, tone: "none", delay: 390 },
    { verb: "light", glow: "caret", blink: 3, hold: 250, tone: "none" },
  ],
  pen: { 0: [20.6, 7.4] },
};
