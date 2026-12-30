import { solid, gloss } from "./kit.js";
const C = { base: "#84CC16", shade: "#5F9A0B", light: "#EAF8CF", cell: "#65A30D" };
const BODY = "M9 13 H35 A5 5 0 0 1 40 18 V19 H42 A2 2 0 0 1 44 21 V27 A2 2 0 0 1 42 29 H40 V30 A5 5 0 0 1 35 35 H9 A5 5 0 0 1 4 30 V18 A5 5 0 0 1 9 13 Z";
const WELL = `x="7.5" y="16.5" width="29" height="15" rx="3"`;
const CELLS = [10, 19, 28];
// One cell per sequence step; light's fill keeps the earlier ones lit.
const cells = (attrs = "") => CELLS.map((x, i) => `<rect data-part="cell${i + 1}"${attrs} x="${x}" y="19.5" width="6" height="9" rx="2" opacity="0"/>`).join("");
export default {
  name: "battery", label: "Battery", group: "Office & tech", story: "Charges up, bar by bar", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C)}
  <rect ${WELL} fill="${C.light}"/>
  ${cells(` fill="${C.cell}"`)}
  ${gloss(9, 14.2, 10)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><rect class="ko" ${WELL}/>
  ${cells()}`,
  line: `
  <path class="s" d="${BODY}"/><rect class="s lt" ${WELL}/>
  ${cells(' class="s"')}`,
  parts: { cell1: null, cell2: null, cell3: null },
  motion: [{ verb: "light", sequence: ["cell1", "cell2", "cell3"], fill: true, hold: 650, tone: "none", sfx: "boot" }],
  pen: { 0: [17, 7.4], 1: 0 },
};
