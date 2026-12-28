import { solid, gloss } from "./kit.js";
const C = { base: "#84CC16", shade: "#5F9A0B", light: "#EAF8CF", cell: "#65A30D" };
const BODY = "M8 13 H36 A4 4 0 0 1 40 17 V19 H42.5 A1.5 1.5 0 0 1 44 20.5 V27.5 A1.5 1.5 0 0 1 42.5 29 H40 V31 A4 4 0 0 1 36 35 H8 A4 4 0 0 1 4 31 V17 A4 4 0 0 1 8 13 Z";
const WELL = `x="7.5" y="16.5" width="29" height="15" rx="2"`;
const cell = (x, paint = "") => `<rect x="${x}" y="19.5" width="6" height="9" rx="1.2"${paint}/>`;
// Each charge level holds all the cells lit so far, so the sequence fills up.
const levels = (paint = "", cls = "") => [[10], [10, 19], [10, 19, 28]]
  .map((xs, i) => `<g data-part="charge${i + 1}" opacity="0">${xs.map((x) => cell(x, paint).replace("<rect", `<rect${cls}`)).join("")}</g>`).join("\n  ");
export default {
  name: "battery", label: "Battery", group: "Office & tech", story: "Charges up, bar by bar", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C)}
  <rect ${WELL} fill="${C.light}"/>
  ${levels(` fill="${C.cell}"`)}
  ${gloss(8, 14.2, 10)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><rect class="ko" ${WELL}/>
  ${levels()}`,
  line: `
  <path class="s" d="${BODY}"/>
  ${levels("", ' class="dot"')}`,
  parts: { charge1: null, charge2: null, charge3: null },
  motion: [{ verb: "light", sequence: ["charge1", "charge2", "charge3"], hold: 650, tone: "none" }],
};
