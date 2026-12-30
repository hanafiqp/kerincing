import { solid, gloss } from "./kit.js";
const C = { base: "#FF6B5B", shade: "#D94A3D", light: "#FFDAD4", chip: "#FFC94D", chipShade: "#D99A1A", stripe: "#3A4A7A" };
const CARD = "M9 11 H39 A4 4 0 0 1 43 15 V33 A4 4 0 0 1 39 37 H9 A4 4 0 0 1 5 33 V15 A4 4 0 0 1 9 11 Z";
// The back face is seen mirrored (it folds out over the hinge), so its signature panel is drawn on the right
// to land on the left once flipped.
export default {
  name: "credit-card", label: "Credit card", group: "Payments", story: "Card flips to its striped back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="front">${solid(CARD, C)}
    <rect x="10" y="17" width="8.5" height="6.5" rx="1.6" fill="${C.chip}"/>
    <rect class="dt" x="10" y="19.6" width="8.5" height="1.2" fill="${C.chipShade}"/>
    <circle cx="35.5" cy="30" r="3" fill="${C.light}"/>
    <rect class="dt" x="10" y="28" width="5" height="2" rx="1" fill="${C.light}"/><rect class="dt" x="16.5" y="28" width="5" height="2" rx="1" fill="${C.light}"/>
    <rect class="dt" x="23" y="28" width="5" height="2" rx="1" fill="${C.light}"/>
    ${gloss(24, 14, 12)}</g>
  <g data-part="back" opacity="0">${solid(CARD, C)}
    <rect x="5" y="15" width="38" height="5.5" fill="${C.stripe}"/>
    <rect x="19" y="25" width="20" height="4.5" rx="1.5" fill="${C.light}"/>
    <rect class="dt" x="11" y="25.8" width="4.5" height="3" rx="1" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <g data-part="front"><path d="${CARD}"/><rect class="ko" x="10" y="17" width="8.5" height="6.5" rx="1.8"/>
    <circle class="ko" cx="35.5" cy="30" r="2.8"/><rect class="ko dt" x="10" y="28" width="18" height="2" rx="1"/></g>
  <g data-part="back" opacity="0"><path d="${CARD}"/><rect class="ko" x="5" y="15" width="38" height="5"/>
    <rect class="ko" x="19" y="25" width="20" height="4.5" rx="1.8"/></g>`,
  line: `
  <g data-part="front"><path class="s" d="${CARD}"/><rect class="s lt" x="10" y="17" width="8.5" height="6.5" rx="1.8"/>
    <circle class="dot" cx="35.5" cy="30" r="1.4"/><path class="dt" d="M10.5 29.5 H27"/></g>
  <g data-part="back" opacity="0"><path class="s" d="${CARD}"/><path d="M5.5 18 H42.5"/>
    <rect class="s lt" x="19" y="24.5" width="20" height="5" rx="2"/></g>`,
  parts: { front: null, back: null },
  motion: [{ verb: "open", part: "front", hinge: [24, 24], mode: "fold", axis: "x", fold: -1, back: "back", hold: 650, material: "hard" }],
  pen: { 0: [38, 7.4], 6: "M20.3 27 L37.7 27" },
};
