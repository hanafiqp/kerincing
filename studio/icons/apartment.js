import { solid, gloss } from "./kit.js";
const C = { base: "#E07A5F", shade: "#B9573E", light: "#FFE6DC", glow: "#FFD84D", roof: "#C9654B" };
// Apartment block: four big windows and a front door. At dusk the flats light up one by one.
const BODY = "M10.5 6 H37.5 A2.5 2.5 0 0 1 40 8.5 V44 H8 V8.5 A2.5 2.5 0 0 1 10.5 6 Z";
const WINS = [["w1", 12, 10], ["w2", 27, 10], ["w3", 12, 23], ["w4", 27, 23]];
const win = (x, y, extra = "") => `<rect x="${x}" y="${y}" width="9" height="9" rx="1.8"${extra}/>`;
const lit = (x, y, extra = "") => `<rect x="${x + 1.5}" y="${y + 1.5}" width="6" height="6" rx="1.2"${extra}/>`;
const DOOR = "M19.5 44 V37.5 A2.5 2.5 0 0 1 22 35 H26 A2.5 2.5 0 0 1 28.5 37.5 V44 Z";
export default {
  name: "apartment", label: "Apartment", group: "Buildings", story: "At dusk the flats light up one by one", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.4)}
  <rect class="dt" x="8" y="20.5" width="32" height="1.6" fill="${C.shade}" opacity=".6"/>
  ${WINS.map(([n, x, y]) => win(x, y, ` fill="${C.light}"`) + win(x, y, ` data-part="${n}" fill="${C.glow}" opacity="0"`)).join("")}
  <path d="${DOOR}" fill="${C.light}"/>
  ${gloss(11, 7.6, 6)}
</svg>`,
  glyph: `
  <path d="${BODY}"/>
  ${WINS.map(([n, x, y]) => win(x, y, ' class="ko"') + lit(x, y, ` data-part="${n}" opacity="0"`)).join("")}
  <path class="ko" d="${DOOR}"/>`,
  line: `
  <path class="s" d="${BODY}"/>
  ${WINS.map(([n, x, y]) => win(x, y, ' class="s lt"') + lit(x, y, ` data-part="${n}" class="lit" opacity="0"`)).join("")}
  <path class="s lt" d="${DOOR}"/>`,
  parts: { w1: null, w2: null, w3: null, w4: null },
  motion: [{ verb: "light", sequence: ["w3", "w2", "w4", "w1"], fill: true, hold: 450, tone: "none", sfx: "click" }],
  pen: { 0: [32.6, 7.4] },
};
