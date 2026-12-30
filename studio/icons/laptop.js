import { solid } from "./kit.js";
const C = { base: "#5B6CFF", shade: "#3D4CD1", light: "#DCE6FF", accent: "#8C9BFF" };
const SCREEN = "M10 9 H38 A3 3 0 0 1 41 12 V31 H7 V12 A3 3 0 0 1 10 9 Z";
const DECK = "M4 31 H44 V34 A3 3 0 0 1 41 37 H7 A3 3 0 0 1 4 34 Z";
const DECK_R = "M6 31 H42 A2 2 0 0 1 44 33 V34 A3 3 0 0 1 41 37 H7 A3 3 0 0 1 4 34 V33 A2 2 0 0 1 6 31 Z"; // rounder copy for glyph/line
export default {
  name: "laptop", label: "Laptop", group: "Office & tech", story: "Lid closes over the keys, opens, lights up", color: C.base,
  body: "plastic", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="screen">${solid(SCREEN, C, 1.2)}
    <rect x="10.5" y="12.5" width="27" height="16" rx="1.5" fill="${C.light}"/>
    <rect class="dt" x="13.5" y="16" width="12" height="2.2" rx="1.1" fill="${C.accent}"/>
    <rect class="dt" x="13.5" y="20.5" width="18" height="2.2" rx="1.1" fill="${C.accent}" opacity=".6"/>
    <rect data-part="glare" x="10.5" y="12.5" width="27" height="16" rx="1.5" fill="#fff" opacity="0"/></g>
  <g data-part="deck">${solid(DECK, C)}<rect class="dt" x="19" y="31" width="10" height="1.8" rx=".9" fill="${C.shade}"/></g>
  <g data-part="shell" opacity="0"><path d="${SCREEN}" fill="${C.shade}"/><circle class="dt" cx="24" cy="20" r="2.4" fill="${C.base}"/></g>
</svg>`,
  glyph: `
  <g data-part="screen"><path d="${SCREEN}"/><rect class="ko" x="10.5" y="12.5" width="27" height="15.5" rx="1.5"/>
    <rect class="dt" x="13.5" y="16" width="11" height="2.6" rx="1.3"/><rect class="dt" x="13.5" y="21" width="17" height="2.6" rx="1.3"/>
    <rect data-part="glare" x="10.5" y="12.5" width="27" height="15.5" rx="1.5" opacity="0"/></g>
  <g data-part="deck"><path class="gap" d="${DECK_R}"/><path d="${DECK_R}"/><rect class="ko dt" x="19" y="31" width="10" height="2.2" rx="1.1"/></g>
  <g data-part="shell" opacity="0"><path class="gap" d="${SCREEN}"/><path d="${SCREEN}"/><circle class="ko" cx="24" cy="20" r="2.6"/></g>`,
  line: `
  <g data-part="screen"><path class="s" d="${SCREEN}"/><rect class="s lt" x="12" y="13.5" width="24" height="13.5" rx="2"/>
    <rect data-part="glare" class="lit" x="12" y="13.5" width="24" height="13.5" rx="2" opacity="0"/></g>
  <g data-part="deck"><path class="s" d="${DECK_R}"/><path class="dt" d="M20 31 H28"/></g>
  <g data-part="shell" opacity="0"><path class="s" d="${SCREEN}"/><circle class="dot" cx="24" cy="20" r="2"/></g>`,
  parts: { screen: null, glare: "screen", deck: null, shell: null },
  motion: [{ verb: "open", sfx: "boot", part: "screen", hinge: [24, 31], mode: "fold", fold: -0.24, back: "shell", hold: 180, flash: "glare", material: "hard" }],
  pen: { 0: [34.4, 7.4], 3: "M5.3 33.98 L42.7 33.98" },
};
