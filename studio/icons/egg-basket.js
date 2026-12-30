import { solid, gloss } from "./kit.js";
const C = { base: "#D9894A", shade: "#B0662A", light: "#FFE6CC", egg: "#FFF6E8", eggShade: "#E8D6BC", brown: "#F2C59A", brownShade: "#D6A06C" };
// Wicker egg basket with an arched handle, three fresh eggs peeking over the rim.
// The basket sways from its handle and the middle egg pops up.
const HANDLE = "M7.5 25 C7.5 10.5 14.5 4 24 4 C33.5 4 40.5 10.5 40.5 25 H35.5 C35.5 13.5 31 9 24 9 C17 9 12.5 13.5 12.5 25 Z";
const egg = (cx, cy, rx, ry) => `M${cx} ${cy - ry} C${cx + rx * 0.72} ${cy - ry} ${cx + rx} ${cy - ry * 0.2} ${cx + rx} ${cy + ry * 0.25} C${cx + rx} ${cy + ry * 0.75} ${cx + rx * 0.55} ${cy + ry} ${cx} ${cy + ry} C${cx - rx * 0.55} ${cy + ry} ${cx - rx} ${cy + ry * 0.75} ${cx - rx} ${cy + ry * 0.25} C${cx - rx} ${cy - ry * 0.2} ${cx - rx * 0.72} ${cy - ry} ${cx} ${cy - ry} Z`;
const EGG1 = egg(15.5, 21, 4.6, 5.6), EGG2 = egg(24, 18, 5, 6.3), EGG3 = egg(32.5, 21, 4.6, 5.6);
const BODY = "M5.5 27 H42.5 L39.2 39.5 A3.4 3.4 0 0 1 35.9 42 H12.1 A3.4 3.4 0 0 1 8.8 39.5 Z";
const RIM = "M3.5 25.75 A2.75 2.75 0 0 1 6.25 23 H41.75 A2.75 2.75 0 0 1 44.5 25.75 A2.75 2.75 0 0 1 41.75 28.5 H6.25 A2.75 2.75 0 0 1 3.5 25.75 Z";
export default {
  name: "egg-basket", label: "Egg basket", group: "Pets & farm", story: "Basket sways, a fresh egg pops up", color: C.base, accent: C.brown,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="basket">
    ${solid(HANDLE, C, 1)}
    <g data-part="egg">${solid(EGG2, { base: C.brown, shade: C.brownShade }, 0.8)}</g>
    ${solid(EGG1, { base: C.egg, shade: C.eggShade }, 0.8)}${solid(EGG3, { base: C.egg, shade: C.eggShade }, 0.8)}
    ${solid(BODY, C, 1.4)}
    <path class="dt" d="M14 30 V40 M19.5 30 V41 M24 30 V41 M28.5 30 V41 M34 30 V40" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <rect x="8" y="33.5" width="32" height="2" rx="1" fill="${C.shade}"/>
    ${solid(RIM, C, 1)}
    ${gloss(8, 24.6, 9)}</g>
</svg>`,
  glyph: `
  <g data-part="basket"><path d="${HANDLE}"/>
    <g data-part="egg"><path class="gap" d="${EGG2}"/><path d="${EGG2}"/></g>
    <path class="gap" d="${EGG1}"/><path d="${EGG1}"/><path class="gap" d="${EGG3}"/><path d="${EGG3}"/>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/><rect class="ko" x="9" y="33.5" width="30" height="2" rx="1"/>
    <path class="gap" d="${RIM}"/><path d="${RIM}"/></g>`,
  line: `
  <g data-part="basket"><path class="s" d="${HANDLE}"/>
    <g data-part="egg"><path class="s ac" d="${EGG2}"/></g>
    <path class="s lt" d="${EGG1}"/><path class="s lt" d="${EGG3}"/>
    <path class="s" d="${BODY}"/><path d="M9 34.5 H39"/>
    <path class="s" d="${RIM}"/></g>`,
  parts: { basket: null, egg: "basket" },
  face: { part: "basket", x: 24, y: 37, s: 1 },
  motion: [
    { verb: "ring", sfx: "none", part: "basket", pivot: [24, 4.5], style: "swing", amp: 6, cycles: 2, tone: "none" },
    { verb: "slide", sfx: "pop", part: "egg", by: [0, -4], hold: 150, material: "none", delay: 120 },
  ],
  pen: { 0: "M9.9 24.07 L10.94 17.63 Q11.19 16.07 11.8 14.61 L11.87 14.43 Q12.4 13.14 13.17 11.98 Q13.94 10.83 14.93 9.89 L14.96 9.86 Q15.92 8.95 17.06 8.28 Q18.2 7.62 19.47 7.23 L19.61 7.19 Q21.02 6.76 22.49 6.63 Q24 6.5 25.49 6.63 Q26.98 6.76 28.39 7.19 L28.53 7.23 Q29.8 7.62 30.94 8.28 Q32.08 8.95 33.04 9.86 L33.07 9.89 Q34.06 10.83 34.81 11.96 Q35.6 13.14 36.13 14.43 L36.2 14.61 Q36.81 16.07 37.06 17.63 L38.1 24.07", 4: [56, 6.8], 6: "M4.8 25.75 L43.2 25.75" },
};
