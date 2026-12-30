import { solid } from "./kit.js";
const C = { base: "#2E9E58", shade: "#1D7340", light: "#C3EDD2", wine: "#B3264B", foil: "#8A1C3A", glass: "#F1FAF4", glassShade: "#BFDCCB" };
const BOTTLE = "M11 12 H15 V19 C15 22 19 23 19 27.5 V40 A2 2 0 0 1 17 42 H9 A2 2 0 0 1 7 40 V27.5 C7 23 11 22 11 19 Z";
// Wine glass: the wine is the round bottom of the bowl, so its level line sits 4 below the rim.
const BOWL = "M31 23 H43 V27 A6 6 0 0 1 31 27 Z";
const WINE = "M31 27 H43 A6 6 0 0 1 31 27 Z";
// Line layer (fun): a fatter bottle with the foil in its outline and no label, a bigger glass, its foot as one line.
const BOTTLE_L = "M10 10.5 H16 V18 C16 21.5 20.5 22.5 20.5 27.5 V40 A2.5 2.5 0 0 1 18 42.5 H8 A2.5 2.5 0 0 1 5.5 40 V27.5 C5.5 22.5 10 21.5 10 18 Z";
const BOWL_L = "M30 22 H44 V27 A7 7 0 0 1 30 27 Z";
const WINE_L = "M30 27 H44 A7 7 0 0 1 30 27 Z";
const G = { base: C.glass, shade: C.glassShade };
export default {
  name: "wine-bottle", label: "Wine bottle", group: "Food & drink", story: "Bottle lifts and tips, glass fills red", color: C.base, accent: "#c0304a",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="35.5" y="32" width="3" height="8" fill="${C.glassShade}"/>
  ${solid("M32.5 39.5 H41.5 A1.25 1.25 0 0 1 41.5 42 H32.5 A1.25 1.25 0 0 1 32.5 39.5 Z", G, 1)}
  ${solid(BOWL, G, 1.2)}
  <path data-part="wine" d="${WINE}" fill="${C.wine}"/>
  <path data-part="stream" d="M37 19.8 V28.5" fill="none" stroke="${C.wine}" stroke-width="2.4" stroke-linecap="round" opacity="0"/>
  <g data-part="bottle">
    ${solid(BOTTLE, C, 1.4)}
    <rect x="10.5" y="10.5" width="5" height="5" rx="1.2" fill="${C.foil}"/>
    <rect x="8.5" y="30" width="9" height="7.5" rx="1.5" fill="${C.light}"/>
    <rect class="dt" x="10.5" y="32.5" width="5" height="1.6" rx=".8" fill="${C.shade}"/>
    <rect class="hl" x="8.6" y="24.5" width="1.6" height="4" rx=".8" fill="#fff" opacity=".35"/></g>
</svg>`,
  glyph: `
  <rect x="35.5" y="32" width="3" height="8"/>
  <path d="M32.5 39.5 H41.5 A1.25 1.25 0 0 1 41.5 42 H32.5 A1.25 1.25 0 0 1 32.5 39.5 Z"/>
  <path d="${BOWL}"/><path class="ko" d="M33.3 23 H40.7 V27 A3.7 3.7 0 0 1 33.3 27 Z"/>
  <path data-part="wine" d="M33.3 27 H40.7 A3.7 3.7 0 0 1 33.3 27 Z"/>
  <rect data-part="stream" x="35.8" y="19.8" width="2.4" height="8.7" rx="1.2" opacity="0"/>
  <g data-part="bottle">
    <path d="${BOTTLE}"/>
    <rect class="gap" x="10.5" y="10.5" width="5" height="5" rx="1.2"/><rect x="10.5" y="10.5" width="5" height="5" rx="1.2"/>
    <rect class="ko" x="9" y="30" width="8" height="7.5" rx="1.5"/>
    <rect class="dt" x="10.8" y="32.8" width="4.4" height="1.8" rx=".9"/></g>`,
  line: `
  <path d="M37 34 V41.5 M31.5 41.5 H42.5"/>
  <path class="s lt" d="${BOWL_L}"/>
  <path data-part="wine" class="s" d="${WINE_L}"/>
  <path data-part="stream" class="liq" d="M37 19.8 V28.5" opacity="0"/>
  <g data-part="bottle">
    <path class="s" d="${BOTTLE_L}"/></g>`,
  parts: { wine: null, stream: null, bottle: null },
  motion: [{ verb: "pour", part: "bottle", pivot: [22.5, 25], angle: 100, hold: 800, stream: "stream", fill: "wine" }],
  pen: { 4: [12.8, 6.3] },
};
