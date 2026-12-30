import { solid, gloss } from "./kit.js";
const C = { base: "#FFC23D", shade: "#D9951A", light: "#FFEFC2" };
const LETTUCE = { base: "#7CC653", shade: "#529A30" }, TOMATO = "#FF5A4E";
// Side view: a folded shell (half moon, round side down) with the fillings piled out of its top.
const SHELL = "M8 22 A16 15 0 0 0 40 22 Z";
// Frilly lettuce: big round leaves that hang out past both ends of the shell (a bowl would hold them inside).
const FILL = "M5 25 Q3.5 20.5 8 19.5 Q8 14.5 13 15 Q15 10.5 19.5 12 Q23 8 27 11.5 Q31 9 33.5 13 Q38.5 12.5 38.5 17.5 Q43.5 18 43 23 Q42 26 39 25 Z";
// The whole taco leans back a little, so it reads as a folded shell, not a bowl.
const TILT = 'transform="translate(24 26) rotate(-14) scale(.95) translate(-24 -26)"';
// The far half of the shell, behind the fillings: its rim shows past both ends, so the fillings sit between two walls.
const BACK = "M4 17 A20 18 0 0 0 44 17 Z";
const B = { base: "#F2AE2A", shade: "#C98712" };
const TOMS = [[15.5, 18.5], [28, 16.5]];
export default {
  name: "taco", label: "Taco", group: "Food", story: "Fillings bounce up, crunch crunch", color: C.base, accent: "#6cc24a",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g ${TILT}>
  ${solid(BACK, B, 1)}
  <g data-part="filling">${solid(FILL, LETTUCE, 1)}
    ${TOMS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="2.6" fill="${TOMATO}"/>`).join("")}
    <circle class="dt" cx="35" cy="19" r="1.6" fill="${TOMATO}"/></g>
  ${solid(SHELL, C, 1.6)}
  <circle class="dt" cx="18" cy="29" r="1.1" fill="${C.shade}"/><circle class="dt" cx="29" cy="31" r="1.1" fill="${C.shade}"/>
  ${gloss(12, 24, 5)}</g>
</svg>`,
  glyph: `<g ${TILT}>
  <path d="${BACK}"/>
  <g data-part="filling"><path class="gap" d="${FILL}"/><path d="${FILL}"/>
    ${TOMS.map(([x, y]) => `<circle class="ko" cx="${x}" cy="${y}" r="2.4"/>`).join("")}</g>
  <path class="gap" d="${SHELL}"/><path d="${SHELL}"/>
  <circle class="ko dt" cx="18" cy="29" r="1.3"/><circle class="ko dt" cx="29" cy="31" r="1.3"/></g>`,
  line: `<g ${TILT}>
  <path class="s" d="${BACK}"/>
  <g data-part="filling"><path class="s ac" d="${FILL}"/></g>
  <path class="s" d="${SHELL}"/></g>`,
  parts: { filling: null },
  motion: [{ verb: "pop", sfx: "crunch", part: "filling", origin: "50% 100%", scale: 1.16, beats: 2, gap: 90, tone: "none" }],
  pen: { 2: [57.2, 6.2] },
};
