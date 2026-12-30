import { solid, gloss } from "./kit.js";
const C = { base: "#4F7BFF", shade: "#3157D6", light: "#DDE6FF", funnel: "#FF6B5B", water: "#7FB2FF", smoke: "#F2F4F8" };
// Side view, bow to the right: hull and cabin are one shape, the funnel sits behind the cabin roof.
const BODY = "M4 25 H12 V18 A3 3 0 0 1 15 15 H31 A3 3 0 0 1 34 18 V25 H44 L39.4 35.6 A2 2 0 0 1 37.6 36.8 H9.6 A2 2 0 0 1 7.8 35.7 Z";
const BAND = "M16.5 18 H29.5 A1.5 1.5 0 0 1 31 19.5 V20.5 A1.5 1.5 0 0 1 29.5 22 H16.5 A1.5 1.5 0 0 1 15 20.5 V19.5 A1.5 1.5 0 0 1 16.5 18 Z";
const FUNNEL = "M21.5 16 L22.6 9.4 A1.6 1.6 0 0 1 24.2 8 H29.4 A1.6 1.6 0 0 1 31 9.6 L30 16 Z";
const PUFF = "M24 9.5 A3 3 0 0 1 25.8 4 A3.8 3.8 0 0 1 32.8 3.6 A3 3 0 0 1 34.8 9.5 Z";
const WAVE = "M6 41.5 Q9.5 39.5 13 41.5 T20 41.5 T27 41.5 T34 41.5 T41 41.5";
const WAVE_G = "M6 40.5 Q9.5 38.5 13 40.5 T20 40.5 T27 40.5 T34 40.5 T41 40.5 V42.7 Q37.5 40.7 34 42.7 T27 42.7 T20 42.7 T13 42.7 T6 42.7 Z";
export default {
  name: "ship", label: "Ship", group: "Vehicles", story: "Rocks on the waves, horn blasts, funnel puffs", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="smoke"><path data-part="puff" d="${PUFF}" fill="${C.smoke}" opacity="0"/></g>
  <g data-part="hull">
    <path d="${FUNNEL}" fill="${C.funnel}"/><rect class="dt" x="22.4" y="11" width="8.4" height="1.8" fill="#fff" opacity=".7"/>
    ${solid(BODY, C, 1.4)}
    <path d="${BAND}" fill="${C.light}"/>
    ${[13, 19, 25, 31].map((x) => `<circle class="dt" cx="${x}" cy="29" r="1.3" fill="${C.light}"/>`).join("")}
    <rect class="dt" x="6" y="32.5" width="34" height="1.6" fill="${C.shade}"/>
    ${gloss(6, 26.4, 6)}</g>
  <path class="dt" d="${WAVE}" fill="none" stroke="${C.water}" stroke-width="2.2" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <g data-part="smoke"><path data-part="puff" d="${PUFF}" opacity="0"/></g>
  <g data-part="hull"><path d="${FUNNEL}"/><path class="gap" d="${BODY}"/><path d="${BODY}"/><path class="ko" d="${BAND}"/>
    ${[13, 19, 25, 31].map((x) => `<circle class="ko dt" cx="${x}" cy="29.5" r="1.4"/>`).join("")}</g>
  <path class="dt" d="${WAVE_G}"/>`,
  line: `
  <g data-part="smoke"><path data-part="puff" class="s lt" d="${PUFF}" opacity="0"/></g>
  <g data-part="hull"><path class="s" d="${FUNNEL}"/><path class="s" d="${BODY}"/><path class="s lt" d="${BAND}"/></g>
  <path class="dt" d="${WAVE}"/>`,
  parts: { smoke: null, puff: "smoke", hull: null },
  motion: [
    { verb: "ring", sfx: "ship-horn", part: "hull", pivot: [24, 36], style: "swing", amp: 5, cycles: 2, tone: "none" },
    { verb: "slide", part: "smoke", by: [4, -3], hold: 700, material: "none" },
    { verb: "light", glow: "puff", hold: 300, tone: "none", delay: 80 },
  ],
  pen: { 2: [59.6, 7.4], 3: "M16.3 20 L29.7 20" },
};
