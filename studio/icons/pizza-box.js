import { solid, gloss } from "./kit.js";
const C = { base: "#D4A15E", shade: "#A6743A", light: "#F6E1BE", inner: "#E8C58F", crust: "#E39B45", cheese: "#FFD45C", pep: "#D9483B" };
// Seen from above: the box with its lid shut, hinged on the back (top) edge.
const BOX = "M7.5 13 H40.5 A2.5 2.5 0 0 1 43 15.5 V37.5 A2.5 2.5 0 0 1 40.5 40 H7.5 A2.5 2.5 0 0 1 5 37.5 V15.5 A2.5 2.5 0 0 1 7.5 13 Z";
const SLICE = "M24 34 L16.5 20.5 A15 15 0 0 1 31.5 20.5 Z";
const pep = (x, y) => `<circle class="dt" cx="${x}" cy="${y}" r="2" fill="${C.pep}"/>`;
export default {
  name: "pizza-box", label: "Pizza box", group: "Food & drink", story: "Lid flips open, hot pizza inside", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="lidBack" d="${BOX}" fill="${C.inner}" opacity="0"/>
  ${solid(BOX, { base: C.light, shade: C.shade }, 3)}
  <circle cx="24" cy="26.5" r="10" fill="${C.crust}"/>
  <circle cx="24" cy="26.5" r="7" fill="${C.cheese}"/>
  ${pep(21, 24)}${pep(27.5, 26.5)}${pep(22.5, 30)}
  <g data-part="lid">
    <path d="${BOX}" fill="${C.base}"/>
    <path d="${SLICE}" fill="${C.light}"/>
    <circle class="dt" cx="22" cy="24" r="1.6" fill="${C.base}"/><circle class="dt" cx="26.5" cy="27" r="1.6" fill="${C.base}"/>
    ${gloss(9, 16, 9)}</g>
</svg>`,
  glyph: `
  <g data-part="lidBack" opacity="0"><path class="gap" d="${BOX}"/><path d="${BOX}"/><rect class="ko" x="8.5" y="16.5" width="31" height="20" rx="1.5"/></g>
  <path d="${BOX}"/>
  <circle class="ko" cx="24" cy="26.5" r="10.5"/><circle cx="24" cy="26.5" r="8"/>
  <circle class="ko dt" cx="21" cy="24" r="1.6"/><circle class="ko dt" cx="27.5" cy="26.5" r="1.6"/><circle class="ko dt" cx="22.5" cy="30" r="1.6"/>
  <g data-part="lid"><path d="${BOX}"/><path class="ko" d="${SLICE}"/>
    <circle class="dt" cx="22" cy="24" r="1.5"/><circle class="dt" cx="26.5" cy="27" r="1.5"/></g>`,
  line: `
  <path data-part="lidBack" class="s lt" d="${BOX}" opacity="0"/>
  <path class="s" d="${BOX}"/>
  <circle class="s lt" cx="24" cy="26.5" r="10"/><circle cx="24" cy="26.5" r="6.5"/>
  <circle class="dot dt" cx="22" cy="25" r="1"/><circle class="dot dt" cx="26.5" cy="27.5" r="1"/>
  <g data-part="lid"><path class="s" d="${BOX}"/><path class="s lt" d="${SLICE}"/></g>`,
  parts: { lidBack: null, lid: null },
  motion: [{ verb: "open", part: "lid", hinge: [24, 13], mode: "fold", fold: -0.32, back: "lidBack", hold: 600, material: "soft" }],
};
