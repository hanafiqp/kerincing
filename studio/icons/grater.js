import { solid, gloss } from "./kit.js";
const C = { base: "#5C7CFA", shade: "#3D5AD6", light: "#DCE4FF", cheese: "#FFD24D", cheeseShade: "#E0A91C" };
// Box grater from the front: tapered body with three rows of cutting slots and a loop handle on top.
// A block of cheese rasps down its face.
const BODY = "M14 10 H34 L39 41 A2 2 0 0 1 37 43 H11 A2 2 0 0 1 9 41 Z";
const LOOP = "M18 10 V7 A3 3 0 0 1 21 4 H27 A3 3 0 0 1 30 7 V10";
const LOOP_G = "M16.7 10 V7 A4.3 4.3 0 0 1 21 2.7 H27 A4.3 4.3 0 0 1 31.3 7 V10 H28.7 V7 A1.7 1.7 0 0 0 27 5.3 H21 A1.7 1.7 0 0 0 19.3 7 V10 Z";
const slot = (x, y, w) => `M${x + 1.7} ${y} H${x + w - 1.7} A1.7 1.7 0 0 1 ${x + w - 1.7} ${y + 3.4} H${x + 1.7} A1.7 1.7 0 0 1 ${x + 1.7} ${y} Z`;
const S1 = slot(17, 16, 14), S2 = slot(16, 24, 16), S3 = slot(15, 32, 18);
const CHEESE = "M27 12 H40 A2 2 0 0 1 42 14 V21 A2 2 0 0 1 40 23 H27 A2 2 0 0 1 25 21 V14 A2 2 0 0 1 27 12 Z";
export default {
  name: "grater", label: "Grater", group: "Kitchen", story: "Cheese rasps down the grater", color: C.base, accent: C.cheese,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${LOOP}" fill="none" stroke="${C.shade}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>
  ${solid(BODY, C, 1.6)}
  <path d="${S1}" fill="${C.light}"/><path d="${S2}" fill="${C.light}"/><path d="${S3}" fill="${C.light}"/>
  <rect class="hl" x="13.5" y="13" width="1.6" height="8" rx=".8" fill="#fff" opacity=".35"/>
  <g data-part="cheese">${solid(CHEESE, { base: C.cheese, shade: C.cheeseShade }, 1.2)}
    <circle class="dt" cx="30" cy="16.5" r="1.3" fill="${C.cheeseShade}"/><circle class="dt" cx="37" cy="19" r="1.1" fill="${C.cheeseShade}"/></g>
</svg>`,
  glyph: `
  <path d="${LOOP_G}"/>
  <path d="${BODY}"/><path class="ko" d="${S1}"/><path class="ko" d="${S2}"/><path class="ko" d="${S3}"/>
  <g data-part="cheese"><path class="gap" d="${CHEESE}"/><path class="t2" d="${CHEESE}"/><circle class="ko dt" cx="30" cy="16.5" r="1.3"/></g>`,
  line: `
  <path d="${LOOP}"/>
  <path class="s" d="${BODY}"/><path class="s lt" d="${S1}"/><path class="s lt" d="${S2}"/><path class="s lt" d="${S3}"/>
  <g data-part="cheese"><path class="s ac" d="${CHEESE}"/></g>`,
  parts: { cheese: null },
  motion: [{ verb: "slide", sfx: "rasp", part: "cheese", by: [0, 12], hold: 220, material: "zip" }],
  pen: { 1: [41, 7.4], 2: "M18.3 17.7 L29.7 17.7", 3: "M17.3 25.7 L30.7 25.7", 4: "M16.3 33.7 L31.7 33.7" },
};
