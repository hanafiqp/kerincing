import { solid, gloss } from "./kit.js";
const C = { base: "#3BA7F0", shade: "#1F7FC4", light: "#D3ECFF" };
const HOUSING = "M19 4 H29 A4 4 0 0 1 33 8 V40 A4 4 0 0 1 29 44 H19 A4 4 0 0 1 15 40 V8 A4 4 0 0 1 19 4 Z";
// Three lamps, 3.5 units apart, each with a dim "off" disc and a bright glow on top.
// Fun is drawn from the line layer: a wider housing gives more color and less outline ink.
const HOUSING_L = "M17 4 H31 A5 5 0 0 1 36 9 V39 A5 5 0 0 1 31 44 H17 A5 5 0 0 1 12 39 V9 A5 5 0 0 1 17 4 Z";
const LAMPS = [["red", 11.5, "#7A3B45", "#FF5A4E"], ["amber", 24, "#7D6A3A", "#FFC93C"], ["green", 36.5, "#2F6A55", "#35D483"]];
export default {
  name: "traffic-light", label: "Traffic light", group: "Transport", story: "Red, amber, then green: go", color: C.base,
  body: "metal", size: 1.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(HOUSING, C, 1.5)}
  ${gloss(18.5, 6, 5)}
  ${LAMPS.map(([n, cy, off, on]) => `
  <path class="dt" d="M18.5 ${cy - 2} A5.5 5.5 0 0 1 29.5 ${cy - 2}" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/>
  <circle cx="24" cy="${cy}" r="4.5" fill="${off}"/>
  <circle data-part="${n}" cx="24" cy="${cy}" r="4.5" fill="${on}" opacity="0"/>`).join("")}
</svg>`,
  glyph: `
  <path d="${HOUSING}"/>
  ${LAMPS.map(([n, cy]) => `<circle class="ko" cx="24" cy="${cy}" r="4.5"/><circle data-part="${n}" cx="24" cy="${cy}" r="3" opacity="0"/>`).join("")}`,
  line: `
  <path class="s" d="${HOUSING_L}"/>
  ${LAMPS.map(([n, cy]) => `<circle class="s lt" cx="24" cy="${cy}" r="4.2"/><circle data-part="${n}" class="lit" cx="24" cy="${cy}" r="2.6" opacity="0"/>`).join("")}`,
  parts: { red: null, amber: null, green: null },
  motion: [{ verb: "light", sfx: "beep", sequence: ["red", "amber", "green"], hold: 600, tone: "none" }],
  pen: { 0: [23.6, 7.4] },
};
