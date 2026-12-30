import { solid, gloss } from "./kit.js";
const C = { base: "#2FB383", shade: "#1F855F", light: "#D4F2E4", gold: "#F5C04A" };
const P = { base: "#FFFBF2", shade: "#E6DCC8", ink: "#C9BBA3" };
// Folding menu: a cover with a name plate, hinged at the left spine. It swings open to show the dishes inside.
const CARD = "M14 4 H36 A3 3 0 0 1 39 7 V41 A3 3 0 0 1 36 44 H14 A3 3 0 0 1 11 41 V7 A3 3 0 0 1 14 4 Z";
const PAGE = "M12 5 H36 A2 2 0 0 1 38 7 V41 A2 2 0 0 1 36 43 H12 Z";
const PLATE = `x="16" y="11" width="18" height="9" rx="2.2"`;
// Dish lines on the inside page: one dish per line, price at the end.
const dish = (y, w) => `<rect class="dt" x="16" y="${y}" width="${w}" height="2" rx="1" fill="${P.ink}"/><rect class="dt" x="30" y="${y}" width="4" height="2" rx="1" fill="${C.base}"/>`;
export default {
  name: "menu-card", label: "Menu card", group: "Restaurant & bar", story: "Cover swings open to the dishes", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(CARD, C, 1.4)}
  <path d="${PAGE}" fill="${P.base}"/>
  <rect x="16" y="9" width="12" height="3" rx="1.5" fill="${C.base}"/>
  ${dish(17, 10)}${dish(22, 12)}${dish(27, 9)}${dish(32, 11)}
  <g data-part="cover">${solid(CARD, C, 0)}
    <rect ${PLATE} fill="${C.light}"/>
    <rect class="dt" x="19" y="14.5" width="12" height="2" rx="1" fill="${C.shade}"/>
    <circle cx="25" cy="31" r="5" fill="${C.gold}"/>
    <rect class="dt" x="11" y="4" width="2.4" height="40" fill="${C.shade}"/>
    ${gloss(15, 7, 8)}</g>
  <g data-part="coverBack" opacity="0"><path d="${CARD}" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <path d="${CARD}"/><path class="ko" d="${PAGE}"/>
  <rect x="16" y="9" width="12" height="3" rx="1.5"/>
  ${[17, 22, 27, 32].map((y, i) => `<rect class="dt" x="16" y="${y}" width="${[10, 12, 9, 11][i]}" height="2" rx="1"/>`).join("")}
  <g data-part="cover"><path d="${CARD}"/><rect class="ko" ${PLATE}/><circle class="ko" cx="25" cy="31" r="5"/></g>
  <g data-part="coverBack" opacity="0"><path class="gap" d="${CARD}"/><path d="${CARD}"/></g>`,
  line: `
  <path class="s lt" d="${CARD}"/>
  <path d="M16 10.5 H27"/><path class="dt" d="M16 18 H26 M16 23 H28 M16 28 H25"/>
  <g data-part="cover"><path class="s" d="${CARD}"/><rect class="s lt" ${PLATE}/><circle class="dot" cx="25" cy="31" r="2"/></g>
  <g data-part="coverBack" opacity="0"><path class="s" d="${CARD}"/></g>`,
  parts: { cover: null, coverBack: null },
  motion: [{ verb: "open", part: "cover", hinge: [11, 24], mode: "fold", axis: "x", fold: -0.3, back: "coverBack", hold: 650, material: "paper" }],
  pen: { 4: [5.6, 6.2] },
};
