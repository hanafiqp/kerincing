import { solid, gloss } from "./kit.js";
const C = { base: "#2FBF71", shade: "#1F9354", light: "#D3F5E1", foam: "#FFFFFF", foamEdge: "#9BE3BB" };
// A big squat bottle with a chunky pump head; pressing it puffs out foam and bubbles.
const BODY = "M14 21.5 H34 A6 6 0 0 1 40 27.5 V38 A6 6 0 0 1 34 44 H14 A6 6 0 0 1 8 38 V27.5 A6 6 0 0 1 14 21.5 Z";
const COLLAR = `<rect x="17.5" y="17" width="13" height="5.5" rx="2"/>`;
const STEM = `<rect x="21.5" y="12" width="5" height="6.5"/>`;
const HEAD = "M16.5 7.5 H35.5 A2.5 2.5 0 0 1 38 10 A2.5 2.5 0 0 1 35.5 12.5 H16.5 A2.5 2.5 0 0 1 14 10 A2.5 2.5 0 0 1 16.5 7.5 Z";
const LABEL = `<rect x="13" y="27" width="22" height="11.5" rx="3"/>`;
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Foam puffs out at the nozzle end; bubbles float up from it.
const FOAM = "M38.5 13 A2.4 2.4 0 0 1 42.6 11.4 A2.2 2.2 0 0 1 44.2 15 A2 2 0 0 1 41.5 17 A2.3 2.3 0 0 1 38.5 13 Z";
const BUBBLES = [[40.5, 5.5, 2.6], [35, 3.8, 1.8], [44.2, 2.6, 1.6]];
const cls = (m, c) => m.replace(/<rect /g, `<rect class="${c}" `);
const paint = (m, fill) => m.replace(/<rect /g, `<rect fill="${fill}" `);
export default {
  name: "shampoo-pump", label: "Shampoo pump", group: "Spa & wellness", story: "Pump squishes down, bubbles foam up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="foam" opacity="0"><path d="${FOAM}" fill="${C.foam}" stroke="${C.foamEdge}" stroke-width="1"/>
    <g data-part="bubbles">${BUBBLES.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.light}" stroke="${C.foamEdge}" stroke-width="1"/>`).join("")}</g></g>
  <g data-part="pump">${paint(STEM, "#E3E0DA")}${solid(HEAD, C, 1.2)}</g>
  ${paint(COLLAR, C.shade)}
  ${solid(BODY, C, 1.6)}
  ${paint(LABEL, C.light)}
  <path class="dt" d="M16.5 32.5 Q19.5 30.5 22.5 32.5 T28.5 32.5 T31.5 32" fill="none" stroke="${C.base}" stroke-width="1.6" stroke-linecap="round"/>
  ${gloss(12, 24, 9)}
</svg>`,
  glyph: `
  <g data-part="foam" opacity="0"><path d="${FOAM}"/>
    <g data-part="bubbles">${BUBBLES.map(([x, y, r]) => `<path d="${disc(x, y, r)}"/>`).join("")}</g></g>
  <g data-part="pump">${STEM}<path d="${HEAD}"/></g>
  ${COLLAR}
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  ${cls(LABEL, "ko")}
  <rect class="dt" x="16.5" y="31.5" width="15" height="2" rx="1"/>`,
  line: `
  <g data-part="foam" opacity="0"><path class="s lt" d="${FOAM}"/>
    <g data-part="bubbles">${BUBBLES.map(([x, y, r]) => `<circle class="s lt" cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g></g>
  <g data-part="pump"><path d="M24 13 V18"/><path class="s" d="${HEAD}"/></g>
  ${cls(COLLAR, "s")}
  <path class="s" d="${BODY}"/>
  ${cls(LABEL, "s lt")}
  <path class="dt" d="M17 32.5 Q20 30.5 23 32.5 T29 32.5"/>`,
  parts: { foam: null, bubbles: "foam", pump: null },
  motion: [
    { verb: "press", part: "pump", depth: 3.5 },
    { verb: "light", glow: "foam", rays: "bubbles", hold: 650, tone: "none", delay: 80 },
  ],
  pen: { 5: "M36.7 10 L15.3 10", 6: "M18.8 19.75 L29.2 19.75", 7: [27.8, 6.9] },
};
