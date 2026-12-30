import { solid, gloss } from "./kit.js";
const C = { base: "#F2A516", shade: "#C77E06", light: "#FFF1CF", glass: "#FFF8EA", glassShade: "#E8D8B8", leaf: "#5BAE4A", leafShade: "#3F8A33" };
// Jamu (herbal tonic): a glass bottle of turmeric jamu (kunyit asam), stoppered with a rolled
// banana-leaf plug as jamu gendong sellers do, poured into a small glass.
const BOTTLE = "M12 9 H16 V15.5 C16 17 20 18 20 21 V40 A2.5 2.5 0 0 1 17.5 42.5 H10.5 A2.5 2.5 0 0 1 8 40 V21 C8 18 12 17 12 15.5 Z";
const PLUG = "M11.6 4.5 H16.4 A1 1 0 0 1 17.4 5.6 L16.8 10 H11.2 L10.6 5.6 A1 1 0 0 1 11.6 4.5 Z";
const LABEL = `x="8" y="26" width="12" height="8" rx="1"`;
const GLASS = "M29 30.5 H40.5 L39.4 40.8 A2 2 0 0 1 37.4 42.6 H32.1 A2 2 0 0 1 30.1 40.8 Z";
const DRINK = "M29.8 35.5 H39.7 L39.2 40.6 A1.6 1.6 0 0 1 37.6 42 H31.9 A1.6 1.6 0 0 1 30.3 40.6 Z";
export default {
  name: "jamu", label: "Jamu", group: "Indonesia", story: "Plug out, jamu pours, glass fills", color: C.base, accent: C.leaf,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(GLASS, { base: C.glass, shade: C.glassShade }, 1.2)}
  <path data-part="drink" d="${DRINK}" fill="${C.base}"/>
  <path data-part="stream" d="M34.7 22 V36" fill="none" stroke="${C.base}" stroke-width="2.4" stroke-linecap="round" opacity="0"/>
  <g data-part="bottle">
    ${solid(BOTTLE, C, 1.4)}
    <rect ${LABEL} fill="${C.light}"/>
    <rect class="dt" x="10.5" y="28.6" width="7" height="1.4" rx=".7" fill="${C.shade}"/><rect class="dt" x="10.5" y="31" width="5" height="1.4" rx=".7" fill="${C.shade}"/>
    <g data-part="plug">${solid(PLUG, { base: C.leaf, shade: C.leafShade }, 0.8)}</g>
    <rect class="hl" x="9.8" y="21" width="1.6" height="4" rx=".8" fill="#fff" opacity=".4"/></g>
</svg>`,
  glyph: `
  <path d="${GLASS}"/><path class="ko" d="M31 32.2 H38.5 L37.7 39.8 A1 1 0 0 1 36.7 40.7 H32.8 A1 1 0 0 1 31.8 39.8 Z"/>
  <path data-part="drink" d="M31.4 36 H38.1 L37.7 39.8 A1 1 0 0 1 36.7 40.7 H32.8 A1 1 0 0 1 31.8 39.8 Z"/>
  <rect data-part="stream" x="33.5" y="22" width="2.4" height="14" rx="1.2" opacity="0"/>
  <g data-part="bottle"><path d="${BOTTLE}"/><rect class="ko" ${LABEL}/><g data-part="plug"><path class="gap" d="${PLUG}"/><path d="${PLUG}"/></g></g>`,
  line: `
  <path class="s lt" d="${GLASS}"/>
  <path data-part="drink" class="s" d="${DRINK}"/>
  <path data-part="stream" d="M34.7 22 V35.5" opacity="0"/>
  <g data-part="bottle"><path class="s" d="${BOTTLE}"/><rect class="s lt" ${LABEL}/><g data-part="plug"><path class="s ac" d="${PLUG}"/></g></g>`,
  parts: { drink: null, stream: null, bottle: null, plug: "bottle" },
  // The leaf plug is pulled first (it moves in the bottle's own frame, so it ends up held above the tilted neck).
  motion: [
    { verb: "slide", part: "plug", by: [-4, -4], hold: 950, material: "none" },
    { verb: "pour", sfx: "water", part: "bottle", pivot: [14, 28], angle: 70, hold: 800, stream: "stream", fill: "drink" },
  ],
  pen: { 3: [39.2, 6.2] },
};
