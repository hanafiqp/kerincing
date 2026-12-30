import { solid, gloss } from "./kit.js";
const C = { base: "#4CAF50", shade: "#2E8B36", light: "#E2F5DF", dome: "#E8EDF2", domeShade: "#B8C2CC", glow: "#FFD84D" };
// Restaurant front with a cloche sign on the roof: the lid lifts and the dish glows, then it closes.
const FACADE = "M8.5 20 H39.5 A2.5 2.5 0 0 1 42 22.5 V44 H6 V22.5 A2.5 2.5 0 0 1 8.5 20 Z";
const PLATE = `x="12.5" y="17" width="23" height="4" rx="2"`;
const LID = "M16 17.5 A8 8 0 0 1 22.5 9.6 V8.5 A1.5 1.5 0 0 1 25.5 8.5 V9.6 A8 8 0 0 1 32 17.5 Z";
const DISH = "M19 17.5 A5 5 0 0 1 29 17.5 Z";
const WINS = [9, 30.5];
const win = (x) => `M${x} 38.5 V30 A4.25 4.25 0 0 1 ${x + 8.5} 30 V38.5 Z`;
const DOOR = "M20.5 44 V31.5 A3.5 3.5 0 0 1 27.5 31.5 V44 Z";
export default {
  name: "restaurant-front", label: "Restaurant", group: "Buildings", story: "The cloche on the roof lifts: dinner is served", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FACADE, C, 1.4)}
  ${WINS.map((x) => `<path d="${win(x)}" fill="${C.light}"/>`).join("")}
  <path d="${DOOR}" fill="${C.light}"/>
  <path d="${DISH}" fill="${C.domeShade}"/>
  <path data-part="dish" d="${DISH}" fill="${C.glow}" opacity="0"/>
  <g data-part="lid">${solid(LID, { base: C.dome, shade: C.domeShade }, 0.8)}
    <path class="hl" d="M19 15.5 A5.5 5.5 0 0 1 21.5 11.8" fill="none" stroke="#fff" stroke-width="1.6" stroke-linecap="round" opacity=".8"/></g>
  ${solid(`M14.5 17 H33.5 A2 2 0 0 1 35.5 19 A2 2 0 0 1 33.5 21 H14.5 A2 2 0 0 1 12.5 19 A2 2 0 0 1 14.5 17 Z`, { base: C.dome, shade: C.domeShade }, 1)}
</svg>`,
  glyph: `
  <path d="${FACADE}"/>
  ${WINS.map((x) => `<path class="ko" d="${win(x)}"/>`).join("")}
  <path class="ko" d="${DOOR}"/>
  <path data-part="dish" d="${DISH}" opacity="0"/>
  <g data-part="lid"><path d="${LID}"/></g>
  <rect class="gap" ${PLATE}/><rect ${PLATE}/>`,
  line: `
  <path class="s" d="${FACADE}"/>
  ${WINS.map((x) => `<path class="s lt" d="${win(x)}"/>`).join("")}
  <path class="s lt" d="${DOOR}"/>
  <path data-part="dish" class="lit" d="${DISH}" opacity="0"/>
  <g data-part="lid"><path class="s lt" d="${LID}"/></g>
  <rect class="s" ${PLATE}/>`,
  parts: { lid: null, dish: null },
  motion: [
    { verb: "open", part: "lid", hinge: [32, 17.5], angle: 32, lift: [0, -1.5], hold: 650, material: "hard", sfx: "success" },
    { verb: "light", glow: "dish", hold: 500, tone: "none", delay: 120 },
  ],
  pen: { 0: [58.4, 7.4], 6: "M34.2 19 L13.8 19" },
};
