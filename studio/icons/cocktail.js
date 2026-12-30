import { solid, gloss } from "./kit.js";
const C = { base: "#FF66B3", shade: "#D63D8C", light: "#FFE0F0", glass: "#EEF6FB", glassShade: "#BCD2DF", cherry: "#E8304A", pick: "#8A5A3C" };
// Cocktail glass (wide cone on a stem) with a cherry on a pick leaning in; the pick dunks and the drink splashes.
const CONE = "M6.5 11 H41.5 A1.5 1.5 0 0 1 42.6 13.5 L25.5 30.5 A2.1 2.1 0 0 1 22.5 30.5 L5.4 13.5 A1.5 1.5 0 0 1 6.5 11 Z";
// The drink shares the cone's walls, so its top edge is the only inner line.
const DRINK = "M7.4 15.5 H40.6 L25.5 30.5 A2.1 2.1 0 0 1 22.5 30.5 Z";
const STEM = `x="22" y="29" width="4" height="11" rx="1"`;
const FOOT = "M14 41.5 C14 39.7 18 38.9 24 38.9 C30 38.9 34 39.7 34 41.5 A2 2 0 0 1 32 43.5 H16 A2 2 0 0 1 14 41.5 Z";
const DROPS = [[15, 8, 1.8], [20.5, 5.5, 1.5]];
export default {
  name: "cocktail", label: "Cocktail", group: "Restaurant & bar", story: "Cherry dunks in, drink splashes", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="garnish"><path d="M21 24 L33 8" stroke="${C.pick}" stroke-width="1.8" stroke-linecap="round"/>
    <circle cx="34" cy="7.5" r="3.6" fill="${C.cherry}"/><circle class="hl" cx="33" cy="6.3" r="1" fill="#fff" opacity=".6"/></g>
  <g data-part="splash" opacity="0">${DROPS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${C.base}"/>`).join("")}</g>
  ${solid(FOOT, { base: C.glass, shade: C.glassShade }, 1.2)}
  <rect ${STEM} fill="${C.glass}"/>
  ${solid(CONE, { base: C.glass, shade: C.glassShade }, 1.2)}
  <path d="${DRINK}" fill="${C.base}"/>
  <rect class="dt" x="11" y="15.5" width="26" height="1.6" fill="${C.light}" opacity=".7"/>
</svg>`,
  glyph: `
  <g data-part="garnish"><path d="M20.3 23.5 L32.3 7.5 L33.7 8.5 L21.7 24.5 Z"/><circle cx="34" cy="7.5" r="3.6"/></g>
  <g data-part="splash" opacity="0">${DROPS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}"/>`).join("")}</g>
  <path d="${FOOT}"/><rect ${STEM}/>
  <path class="gap" d="${CONE}"/><path d="${CONE}"/>
  <path class="ko" d="M9.5 13.5 H38.5 L36.5 15.5 H11.5 Z"/>`,
  line: `
  <g data-part="garnish"><path d="M21 24 L31.5 10"/><circle class="s" cx="34" cy="7.5" r="3.4"/></g>
  <g data-part="splash" opacity="0">${DROPS.map(([x, y]) => `<circle class="dot" cx="${x}" cy="${y}" r="1"/>`).join("")}</g>
  <rect class="s lt" ${STEM}/>
  <path class="s lt" d="${FOOT}"/>
  <path class="s lt" d="${CONE}"/>
  <path class="s" d="${DRINK}"/>`,
  parts: { garnish: null, splash: null },
  motion: [
    { verb: "slide", part: "garnish", by: [-3, 4], material: "none", hold: 300 },
    { verb: "light", sfx: "water", glow: "splash", hold: 220, tone: "none", delay: 220 },
  ],
  pen: { 4: "M24 30.3 L24 38.7", 5: "M15.33 41.83 L19.66 41.51 Q24 41.2 28.34 41.51 L32.67 41.83", 6: [11.6, 6.7] },
};
