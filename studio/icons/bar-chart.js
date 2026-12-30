import { solid, gloss } from "./kit.js";
const C = { base: "#3B82F6", shade: "#2563D6", light: "#D3E3FF", glow: "#FFD23F" };
const BOARD = "M10 7 H38 A4 4 0 0 1 42 11 V37 A4 4 0 0 1 38 41 H10 A4 4 0 0 1 6 37 V11 A4 4 0 0 1 10 7 Z";
// Three bars on the board, short to tall; each has a dim face and a bright face that lights in turn.
const BARS = [["bar1", 10.5, 26], ["bar2", 20.5, 19.5], ["bar3", 30.5, 13]];
const B = (x, y, inset = 0) => `x="${x + inset}" y="${y + inset}" width="${7 - 2 * inset}" height="${35 - y - 2 * inset}" rx="${2 - inset / 2}"`;
export default {
  name: "bar-chart", label: "Bar chart", group: "Payments", story: "Bars light up, short to tall", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BOARD, C)}${gloss(11, 9.2, 8)}
  <path class="dt" d="M13 21 L23 15.5 L28 18 L36 10.5" fill="none" stroke="${C.light}" stroke-opacity=".6" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
  ${BARS.map(([n, x, y]) => `<rect ${B(x, y)} fill="${C.light}"/><rect data-part="${n}" ${B(x, y)} fill="${C.glow}" opacity="0"/>`).join("")}
</svg>`,
  glyph: `
  <path d="${BOARD}"/>
  ${BARS.map(([n, x, y]) => `<rect class="ko" ${B(x, y)}/><rect data-part="${n}" ${B(x, y, 1.6)} opacity="0"/>`).join("")}`,
  line: `
  <path class="s" d="${BOARD}"/>
  ${BARS.map(([n, x, y]) => `<rect class="s lt" ${B(x, y)}/><rect data-part="${n}" class="lit" ${B(x, y, 1.8)} opacity="0"/>`).join("")}`,
  parts: { bar1: null, bar2: null, bar3: null },
  motion: [{ verb: "light", sequence: ["bar1", "bar2", "bar3"], fill: true, hold: 500, tone: "none", sfx: "boot" }],
  pen: { 0: [35.6, 7.4], 1: "M14 27.3 L14 33.7", 3: "M24 20.8 L24 33.7", 5: "M34 14.3 L34 33.7" },
};
