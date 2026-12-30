import { solid, gloss } from "./kit.js";
const C = { base: "#22B8A0", shade: "#16897A", light: "#DDF7F1", tea: "#C9792F", sugar: "#FFFFFF", sugarShade: "#D5DEE6" };
// A wide porcelain tea cup on a saucer, tea showing in the rim. A sugar cube hangs above it,
// drops in past the front rim and the tea splashes. The cube is drawn over the tea but under the
// cup's front wall, so it vanishes into the cup.
const RIM = "M7 20 A14 3.5 0 0 1 35 20 A14 3.5 0 0 1 7 20 Z";
const TEA = "M9.5 20.3 A11.5 2.4 0 0 1 32.5 20.3 A11.5 2.4 0 0 1 9.5 20.3 Z";
const BOWL = "M7 20 A14 3.5 0 0 0 35 20 C35 29.5 29 36 21 36 C13 36 7 29.5 7 20 Z";
const HANDLE = "M34.6 23 H37 A4 4 0 0 1 37 31 H31.5";
const SAUCER = "M6.5 36 H39.5 A2.5 2.5 0 0 1 39.5 41 H6.5 A2.5 2.5 0 0 1 6.5 36 Z";
const CUBE = `x="17.5" y="3" width="8.5" height="8.5" rx="1.8"`;
const DROPS = [[13.5, 14.5], [29, 13.5]];
export default {
  name: "tea-cup", label: "Tea cup", group: "Drinks", story: "Sugar cube drops in, tea splashes", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(SAUCER, C, 1.4)}
  <path class="sh" d="${HANDLE}" fill="none" stroke="${C.shade}" stroke-width="3.2" stroke-linecap="round" transform="translate(0 1.4)"/><path d="${HANDLE}" fill="none" stroke="${C.base}" stroke-width="3.2" stroke-linecap="round"/>
  <path d="${RIM}" fill="${C.light}"/><path d="${TEA}" fill="${C.tea}"/>
  <g data-part="cube"><rect ${CUBE} fill="${C.sugar}"/><rect class="dt" x="17.5" y="9.5" width="8.5" height="2" rx="1" fill="${C.sugarShade}"/></g>
  <g data-part="splash" opacity="0">${DROPS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8" fill="${C.tea}"/>`).join("")}</g>
  ${solid(BOWL, C, 1.4)}
  <path class="dt" d="M12 27 H30" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
  ${gloss(11, 23.5, 6)}
</svg>`,
  glyph: `
  <path d="${SAUCER}"/>
  <path d="M34.6 21 H37 A6 6 0 0 1 37 33 H31.5 V29 H37 A2 2 0 0 0 37 25 H34.6 Z"/>
  <path d="${RIM}"/><path class="ko" d="${TEA}"/>
  <g data-part="cube"><rect class="gap" ${CUBE}/><rect ${CUBE}/></g>
  <g data-part="splash" opacity="0">${DROPS.map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.8"/>`).join("")}</g>
  <path class="gap" d="${BOWL}"/><path d="${BOWL}"/>`,
  line: `
  <path class="s" d="${SAUCER}"/>
  <path d="${HANDLE}"/>
  <path class="s lt" d="${RIM}"/>
  <g data-part="cube"><rect class="s lt" ${CUBE}/></g>
  <g data-part="splash" opacity="0">${DROPS.map(([x, y]) => `<circle class="s lt" cx="${x}" cy="${y}" r="1.8"/>`).join("")}</g>
  <path class="s" d="${BOWL}"/>`,
  parts: { cube: null, splash: null },
  motion: [
    { verb: "slide", part: "cube", by: [0, 17], hold: 260, material: "none" },
    { verb: "light", sfx: "water", glow: "splash", hold: 200, tone: "none", delay: 250 },
  ],
  pen: { 0: "M40.7 38.5 L5.3 38.5", 2: "M8.3 20.04 L33.7 20.04", 6: [66.8, 5.9] },
};
