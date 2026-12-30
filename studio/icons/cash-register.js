import { solid, gloss } from "./kit.js";
const C = { base: "#3CC4A0", shade: "#24957A", light: "#CFF3E9", key: "#FFC845" };
const BODY = "M12 13 H36 A3 3 0 0 1 38.9 15.3 L41 29 H7 L9.1 15.3 A3 3 0 0 1 12 13 Z";
const HOUSING = "M6 29 H42 V40 A3 3 0 0 1 39 43 H9 A3 3 0 0 1 6 40 Z";
const keys = [12.5, 17.5, 22.5].flatMap((x) => [17.5, 22.5].map((y) => `<rect class="dt" x="${x}" y="${y}" width="3.5" height="2.6" rx="1" fill="${C.light}"/>`)).join("");
export default {
  name: "cash-register", label: "Cash register", group: "Front desk", story: "Key pressed, ding, drawer slides out", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="29.5" y="9" width="3" height="5" fill="${C.shade}"/>
  <rect x="24" y="3.5" width="14" height="6.5" rx="2" fill="${C.base}"/>
  <rect class="dt" x="26" y="5.3" width="10" height="2.9" rx="1" fill="${C.light}"/>
  ${solid(BODY, C, 1.6)}${keys}${gloss(13, 14.5, 10)}
  <rect data-part="key" x="29" y="18" width="6.5" height="6" rx="1.6" fill="${C.key}"/>
  ${solid(HOUSING, C)}
  <g data-part="drawer"><rect x="10" y="32" width="28" height="8" rx="2" fill="${C.light}"/>
    <rect class="dt" x="20" y="35" width="8" height="2" rx="1" fill="${C.base}"/></g>
</svg>`,
  glyph: `
  <rect x="29.5" y="9" width="3" height="5"/>
  <rect x="24" y="3.5" width="14" height="6.5" rx="3"/><rect class="ko dt" x="26" y="5.3" width="10" height="2.9" rx="1"/>
  <path d="${BODY}"/>${[12.5, 17.5, 22.5].flatMap((x) => [17.5, 22.5].map((y) => `<rect class="ko dt" x="${x}" y="${y}" width="3.5" height="2.6" rx="1"/>`)).join("")}
  <rect data-part="key" class="ko" x="29" y="18" width="6.5" height="6" rx="1.6"/>
  <path class="gap" d="${HOUSING}"/><path d="${HOUSING}"/>
  <g data-part="drawer"><rect class="gap" x="10" y="32" width="28" height="8" rx="3"/><rect x="10" y="32" width="28" height="8" rx="3"/>
    <rect class="ko" x="19.5" y="34.6" width="9" height="2.8" rx="1.4"/></g>`,
  line: `
  <path d="M31 10 V13"/><rect class="s lt" x="24" y="3.5" width="14" height="6.5" rx="3"/>
  <path class="s" d="${BODY}"/><path class="dt" d="M13 19 H24 M13 24 H24"/>
  <rect data-part="key" class="s lt" x="29" y="18" width="6.5" height="6" rx="2.5"/>
  <path class="s" d="${HOUSING}"/>
  <g data-part="drawer"><rect class="s" x="10" y="32" width="28" height="8" rx="3"/><path d="M21 36 H27"/></g>`,
  parts: { key: null, drawer: null },
  motion: [
    { verb: "press", sfx: "coin", part: "key", depth: 1.5, ding: 1568 },
    { verb: "slide", part: "drawer", by: [0, 4], grow: 1.1, hold: 520, delay: 120, material: "drawer" },
  ],
  pen: { 2: [29, 6.7], 5: [41, 6.9], 6: 0 },
};
