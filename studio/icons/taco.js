import { solid, gloss } from "./kit.js";
const C = { base: "#FFC23D", shade: "#D9951A", light: "#FFEFC2" };
const LETTUCE = { base: "#7CC653", shade: "#529A30" }, TOMATO = "#FF5A4E";
// Side view: a folded shell (half moon, round side down) with the fillings piled out of its top.
const SHELL = "M5 22 A19 18 0 0 0 43 22 Z";
// Frilly lettuce edge: round bumps all along the top.
const FILL = "M6 23 Q4.5 18 9.5 18 Q10 13.5 14.5 14.5 Q16.5 10.5 20.5 12.5 Q23.5 9 27 12 Q30.5 9.5 33 13 Q37.5 12 37.5 16.5 Q42.5 17 42 23 Z";
// The whole taco leans back a little, so it reads as a folded shell, not a bowl.
const TILT = 'transform="rotate(-14 24 28)"';
const TOMS = [[16, 18.5], [28, 16.5]];
export default {
  name: "taco", label: "Taco", group: "Food", story: "Fillings bounce up, crunch crunch", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g ${TILT}>
  <g data-part="filling">${solid(FILL, LETTUCE, 1)}
    ${TOMS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${TOMATO}"/>`).join("")}
    <circle class="dt" cx="35" cy="19" r="1.6" fill="${TOMATO}"/></g>
  ${solid(SHELL, C, 1.6)}
  <circle class="dt" cx="17" cy="32" r="1.1" fill="${C.shade}"/><circle class="dt" cx="29" cy="35" r="1.1" fill="${C.shade}"/>
  ${gloss(10, 24, 6)}</g>
</svg>`,
  glyph: `<g ${TILT}>
  <g data-part="filling"><path d="${FILL}"/>
    ${TOMS.map(([x, y]) => `<circle class="ko" cx="${x}" cy="${y}" r="2.4"/>`).join("")}</g>
  <path class="gap" d="${SHELL}"/><path d="${SHELL}"/>
  <circle class="ko dt" cx="17" cy="32" r="1.3"/><circle class="ko dt" cx="29" cy="35" r="1.3"/></g>`,
  line: `<g ${TILT}>
  <g data-part="filling"><path class="s lt" d="${FILL}"/>
    ${TOMS.map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1"/>`).join("")}</g>
  <path class="s" d="${SHELL}"/></g>`,
  parts: { filling: null },
  motion: [{ verb: "pop", sfx: "rustle", part: "filling", origin: "50% 100%", scale: 1.16, beats: 2, gap: 90, tone: "none" }],
};
