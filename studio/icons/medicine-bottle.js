import { solid, gloss } from "./kit.js";
const C = { base: "#F59E0B", shade: "#C77A00", light: "#FFEFD0", cap: "#FFFFFF", capShade: "#D9DEE8", pill: "#FF6B8B", pillShade: "#D94A6B" };
// An amber pill bottle with a white flip-top cap and a label. The cap pops open and a pill hops up.
const CAP = "M15.5 8 H32.5 A2 2 0 0 1 34.5 10 V15 A2 2 0 0 1 32.5 17 H15.5 A2 2 0 0 1 13.5 15 V10 A2 2 0 0 1 15.5 8 Z";
const BODY = "M15 17 H33 A4 4 0 0 1 37 21 V40 A4 4 0 0 1 33 44 H15 A4 4 0 0 1 11 40 V21 A4 4 0 0 1 15 17 Z";
const LABEL = `x="14.5" y="24" width="19" height="14" rx="2"`;
const CROSS = "M22.5 26.5 H25.5 V29.5 H28.5 V32.5 H25.5 V35.5 H22.5 V32.5 H19.5 V29.5 H22.5 Z";
const PILL = `x="18.5" y="11" width="11" height="5.5" rx="2.75"`;
const PTILT = "rotate(-20 24 13.75)";
export default {
  name: "medicine-bottle", label: "Medicine bottle", group: "Health", story: "Cap flips open, a pill hops up", color: C.base, accent: C.pill,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="pill"><rect ${PILL} transform="${PTILT}" fill="${C.pill}"/><rect x="24" y="11" width="5.5" height="5.5" transform="${PTILT}" fill="${C.pillShade}" opacity=".35"/></g>
  ${solid(BODY, C, 1.6)}
  <rect ${LABEL} fill="${C.light}"/>
  <path d="${CROSS}" fill="${C.base}"/>
  ${gloss(14, 19.5, 8)}
  <g data-part="cap">${solid(CAP, { base: C.cap, shade: C.capShade }, 1.2)}
    <path class="dt" d="M18 10 V15 M21.5 10 V15 M25 10 V15 M28.5 10 V15" stroke="${C.capShade}" stroke-width="1.2"/></g>
</svg>`,
  glyph: `
  <g data-part="pill"><rect ${PILL} transform="${PTILT}"/></g>
  <path d="${BODY}"/><rect class="ko" ${LABEL}/><path d="${CROSS}"/>
  <g data-part="cap"><path class="gap" d="${CAP}"/><path d="${CAP}"/></g>`,
  line: `
  <g data-part="pill"><rect class="s ac" ${PILL} transform="${PTILT}"/></g>
  <path class="s" d="${BODY}"/><rect class="s lt" ${LABEL}/><path class="s" d="${CROSS}"/>
  <g data-part="cap"><path class="s lt" d="${CAP}"/></g>`,
  parts: { pill: null, cap: null },
  motion: [{ verb: "open", part: "cap", hinge: [34.5, 17], angle: 28, lift: [3, -4], reveal: "pill", revealBy: -9, hold: 420, material: "hard" }],
  pen: { 1: [26, 7] },
};
