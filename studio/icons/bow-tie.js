import { solid } from "./kit.js";
const C = { base: "#3E7BFA", shade: "#2A5BD0", light: "#CFE0FF", dot: "#FFC94D" };
// Two puffed wings pinched by a round knot.
const WING_L = "M19.5 20 L9 13 A3.2 3.2 0 0 0 4 15.7 V32.3 A3.2 3.2 0 0 0 9 35 L19.5 28 Z";
const WING_R = "M28.5 20 L39 13 A3.2 3.2 0 0 1 44 15.7 V32.3 A3.2 3.2 0 0 1 39 35 L28.5 28 Z";
const KNOT = `x="18" y="18" width="12" height="12" rx="3.6"`;
const DOTS = [[9, 20], [9, 28], [14, 24], [39, 20], [39, 28], [34, 24]];
export default {
  name: "bow-tie", label: "Bow tie", group: "Celebration", story: "Bow tie wiggles on its knot", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tie">
    ${solid(WING_L, C, 1.4)}${solid(WING_R, C, 1.4)}
    <path class="dt" d="M8 18 L16 22.5 M8 30 L16 25.5 M40 18 L32 22.5 M40 30 L32 25.5" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    ${DOTS.map(([x, y]) => `<circle class="dt" cx="${x}" cy="${y}" r="1.3" fill="${C.dot}"/>`).join("")}
    <rect class="sh" x="18" y="19.4" width="12" height="12" rx="3.6" fill="${C.shade}"/>
    <rect ${KNOT} fill="#5A90FF"/>
    <rect class="hl" x="20.5" y="20" width="5" height="1.6" rx=".8" fill="#fff" opacity=".4"/></g>
</svg>`,
  glyph: `
  <g data-part="tie"><path d="${WING_L}"/><path d="${WING_R}"/>
    ${DOTS.map(([x, y]) => `<circle class="ko dt" cx="${x}" cy="${y}" r="1.4"/>`).join("")}
    <rect class="gap" ${KNOT}/><rect ${KNOT}/></g>`,
  line: `
  <g data-part="tie"><path class="s" d="${WING_L}"/><path class="s" d="${WING_R}"/>
    <path class="dt" d="M8.5 19 L14.5 22.5 M39.5 19 L33.5 22.5"/>
    <rect class="s" ${KNOT}/></g>`,
  parts: { tie: null },
  motion: [{ verb: "ring", part: "tie", pivot: [24, 24], style: "swing", amp: 12, cycles: 2, tone: "none", sfx: "swoosh" }],
  pen: { 0: [6.2, 5.6], 1: [21.2, 5.6] },
};
