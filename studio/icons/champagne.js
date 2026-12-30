import { solid, gloss } from "./kit.js";
const C = { base: "#2DB572", shade: "#1E8A55", light: "#FFF3D6", foil: "#FFC94D", foilShade: "#D99A1A", cork: "#E2A766", corkShade: "#B07A42", fizz: "#FFE58A" };
const BOTTLE = "M21 13 H27 V19.5 C27 22.5 33 23.5 33 28.5 V41 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15 41 V28.5 C15 23.5 21 22.5 21 19.5 Z";
const FOIL = `x="20" y="11.5" width="8" height="7" rx="2"`;
const LABEL = `x="17.5" y="29.5" width="13" height="8.5" rx="2.2"`;
const CORK = "M21 12.5 V8 A3 3 0 0 1 24 5 A3 3 0 0 1 27 8 V12.5 Z";
// Line layer: the neck is as wide as the foil and the label wraps round the bottle, so each adds only
// its top and bottom edges, not a second outline (less navy in fun).
const BOTTLE_L = "M20 13 H28 V19.5 C28 22.5 33 23.5 33 28.5 V41 A3 3 0 0 1 30 44 H18 A3 3 0 0 1 15 41 V28.5 C15 23.5 20 22.5 20 19.5 Z";
const FOIL_L = "M22 11.5 H26 A2 2 0 0 1 28 13.5 V18.5 H20 V13.5 A2 2 0 0 1 22 11.5 Z";
// A filled bar with round ends (the glyph layer has no strokes).
const bar = (x1, y1, x2, y2, w = 2.2) => { const L = Math.hypot(x2 - x1, y2 - y1), r = w / 2, nx = (-(y2 - y1) / L) * r, ny = ((x2 - x1) / L) * r, f = (v) => +v.toFixed(2);
  return `<path d="M${f(x1 + nx)} ${f(y1 + ny)} L${f(x2 + nx)} ${f(y2 + ny)} A${r} ${r} 0 0 0 ${f(x2 - nx)} ${f(y2 - ny)} L${f(x1 - nx)} ${f(y1 - ny)} A${r} ${r} 0 0 0 ${f(x1 + nx)} ${f(y1 + ny)} Z"/>`; };
// Spray lines either side of the neck, mirrored so they grow out from the mouth.
const SPRAY = [[17, 10, 13.5, 7.5], [31, 10, 34.5, 7.5], [16.5, 14.5, 12.5, 14.5], [31.5, 14.5, 35.5, 14.5]];
const BUBBLES = [[18, 4.5, 1.6], [30, 4.5, 1.6]];
export default {
  name: "champagne", label: "Champagne", group: "Celebration", story: "Cork pops off, fizz sprays out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="spray" opacity="0" fill="none" stroke="${C.foil}" stroke-width="2.2" stroke-linecap="round">
    ${SPRAY.map(([a, b, c, d]) => `<path d="M${a} ${b} L${c} ${d}"/>`).join("")}</g>
  <g data-part="fizz" opacity="0">${BUBBLES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.fizz}"/>`).join("")}</g>
  <g data-part="cork"><path d="${CORK}" fill="${C.cork}"/><rect class="dt" x="21" y="9" width="6" height="1.4" fill="${C.corkShade}"/></g>
  ${solid(BOTTLE, C, 1.4)}
  <rect ${FOIL} fill="${C.foil}"/><rect class="sh" x="20" y="16.5" width="8" height="2" rx="1" fill="${C.foilShade}"/>
  <rect ${LABEL} fill="${C.light}"/>
  <rect class="dt" x="20.5" y="32" width="7" height="1.6" rx=".8" fill="${C.shade}"/><rect class="dt" x="21.5" y="34.6" width="5" height="1.4" rx=".7" fill="${C.foilShade}"/>
  <rect class="hl" x="17.2" y="27" width="1.6" height="13" rx=".8" fill="#fff" opacity=".3"/>
</svg>`,
  glyph: `
  <g data-part="spray" opacity="0">${SPRAY.map(([a, b, c, d]) => bar(a, b, c, d)).join("")}</g>
  <g data-part="fizz" opacity="0">${BUBBLES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
  <g data-part="cork"><path d="${CORK}"/></g>
  <path d="${BOTTLE}"/>
  <rect class="gap" ${FOIL}/><rect ${FOIL}/>
  <rect class="ko" ${LABEL}/><rect class="dt" x="20.5" y="32.2" width="7" height="2" rx="1"/>`,
  line: `
  <g data-part="spray" opacity="0"><path d="${SPRAY.map(([a, b, c, d]) => `M${a} ${b} L${c} ${d}`).join(" ")}"/></g>
  <g data-part="fizz" opacity="0">${BUBBLES.map(([x, y]) => `<circle class="s lt" cx="${x}" cy="${y}" r="1.8"/>`).join("")}</g>
  <g data-part="cork"><path class="s lt" d="${CORK}"/></g>
  <path class="s" d="${BOTTLE_L}"/>
  <path class="s lt" d="${FOIL_L}"/>
  <path class="s lt" d="M15 29.5 H33 V38 H15 Z"/>`,
  parts: { spray: null, fizz: null, cork: null },
  motion: [
    { verb: "slide", part: "cork", by: [0, -4], material: "switch", hold: 420 },
    { verb: "light", glow: "fizz", rays: "spray", hold: 450, tone: "none", delay: 60 },
    { verb: "pop", part: "fizz", scale: 1.4, tone: "pop", delay: 60 },
  ],
  pen: { 4: [44, 6.4] },
};
