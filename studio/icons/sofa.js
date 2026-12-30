import { solid, gloss } from "./kit.js";
const C = { base: "#4C7DF0", shade: "#3458C4", light: "#DCE6FF", pillow: "#FFC23D", pillowShade: "#E09B00", leg: "#8A5A2B" };
// A long, low three-seater seen from the front: wide back, two seat cushions, rolled arms, wooden feet.
// The yellow throw pillow in the corner gets two fluffing pats (thump, thump).
const BACK = "M10 14 H38 A4 4 0 0 1 42 18 V28 H6 V18 A4 4 0 0 1 10 14 Z";
const ARM_L = "M7 20 A4 4 0 0 1 11 24 V34.5 A1.5 1.5 0 0 1 9.5 36 H4.5 A1.5 1.5 0 0 1 3 34.5 V24 A4 4 0 0 1 7 20 Z";
const ARM_R = "M41 20 A4 4 0 0 1 45 24 V34.5 A1.5 1.5 0 0 1 43.5 36 H38.5 A1.5 1.5 0 0 1 37 34.5 V24 A4 4 0 0 1 41 20 Z";
const SEAT_L = "M12 25 H24 V30.5 H10 V27 A2 2 0 0 1 12 25 Z";
const SEAT_R = "M24 25 H36 A2 2 0 0 1 38 27 V30.5 H24 Z";
const BASE = "M10 30.5 H38 V36 H10 Z";
const LEGS = `<rect x="5.5" y="35" width="3.5" height="4" rx="1.2"/><rect x="39" y="35" width="3.5" height="4" rx="1.2"/>`;
const PILLOW = `<rect x="13" y="15.8" width="9.5" height="9.5" rx="3" transform="rotate(-10 17.75 20.5)"/>`;
export default {
  name: "sofa", label: "Sofa", group: "Home & furniture", story: "Throw pillow gets two fluffing pats", color: C.base, accent: C.pillow,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g fill="${C.leg}">${LEGS}</g>
  ${solid(BACK, C, 1)}${gloss(26, 16, 9)}
  <path d="${BASE}" fill="${C.shade}"/>
  <path d="${SEAT_L}" fill="${C.base}"/><path d="${SEAT_R}" fill="${C.base}"/>
  <rect x="23.4" y="25" width="1.2" height="5.5" fill="${C.shade}"/>
  <g data-part="pillow"><g fill="${C.pillow}">${PILLOW}</g>
    <circle class="dt" cx="17.75" cy="20.5" r="1.2" fill="${C.pillowShade}"/></g>
  ${solid(ARM_L, C, 1.2)}${solid(ARM_R, C, 1.2)}
</svg>`,
  glyph: `
  ${LEGS}<path d="${BACK}"/>
  <path class="gap" d="${BASE}"/><path d="${BASE}"/>
  <path class="gap" d="${SEAT_L}"/><path d="${SEAT_L}"/><path class="gap" d="${SEAT_R}"/><path d="${SEAT_R}"/>
  <g data-part="pillow"><rect class="gap" x="13" y="15.8" width="9.5" height="9.5" rx="3" transform="rotate(-10 17.75 20.5)"/>${PILLOW}</g>
  <path class="gap" d="${ARM_L}"/><path d="${ARM_L}"/><path class="gap" d="${ARM_R}"/><path d="${ARM_R}"/>`,
  line: `
  <rect class="s" x="5.5" y="35" width="3.5" height="4" rx="1.2"/><rect class="s" x="39" y="35" width="3.5" height="4" rx="1.2"/>
  <path class="s" d="${BACK}"/><path class="s" d="${BASE}"/>
  <path class="s" d="${SEAT_L}"/><path class="s" d="${SEAT_R}"/>
  <g data-part="pillow"><rect class="s ac" x="13" y="15.8" width="9.5" height="9.5" rx="3" transform="rotate(-10 17.75 20.5)"/></g>
  <path class="s" d="${ARM_L}"/><path class="s" d="${ARM_R}"/>`,
  parts: { pillow: null },
  motion: [{ verb: "pop", part: "pillow", scale: 1.22, beats: 2, gap: 90, tone: "beat" }],
  pen: { 2: [19.4, 6.8], 3: "M11.3 33.25 L36.7 33.25", 4: "M22.7 27.75 L11.3 27.75", 5: "M36.7 27.75 L25.3 27.75" },
};
