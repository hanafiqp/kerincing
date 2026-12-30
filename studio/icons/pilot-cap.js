import { solid, gloss } from "./kit.js";
const C = { base: "#4A6CF7", shade: "#2F4FD1", light: "#E2E8FF", visor: "#2B3A80", gold: "#FFC94D", goldShade: "#D99A1A", glow: "#FFF1B8" };
// Pilot's peaked cap, front view: wide crown, band, glossy visor, gold wings badge on the front.
const CROWN = "M8.5 22 C6 22 4.5 20.5 5 18.5 C6.5 12.5 14 8 24 8 C34 8 41.5 12.5 43 18.5 C43.5 20.5 42 22 39.5 22 Z";
const BAND = "M11 22 H37 V29 H11 Z";
const VISOR = "M9 29 H39 A2 2 0 0 1 40.8 31.8 C38.5 36.5 32 39 24 39 C16 39 9.5 36.5 7.2 31.8 A2 2 0 0 1 9 29 Z";
const WINGS = "M12.5 17 H20.6 A3.6 3.6 0 0 1 27.4 17 H35.5 L32.5 20.5 H27.4 A3.6 3.6 0 0 1 20.6 20.5 H15.5 Z";
export default {
  name: "pilot-cap", label: "Pilot cap", group: "Airport", story: "Cap tips hello, wings badge shines", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="cap">
    ${solid(CROWN, C, 0)}
    ${solid(BAND, C, 0)}<rect class="dt" x="11" y="24.8" width="26" height="1.6" fill="${C.gold}"/>
    ${solid(VISOR, { base: C.visor, shade: "#1E2A60" }, 1.4)}
    <path class="hl" d="M13 32.5 C17 34.6 21 35.2 25 35.2" fill="none" stroke="#fff" stroke-opacity=".35" stroke-width="1.6" stroke-linecap="round"/>
    ${gloss(15, 11.5, 12)}
    <g data-part="badge"><path d="${WINGS}" fill="${C.gold}"/><circle class="dt" cx="24" cy="18.8" r="1.4" fill="${C.goldShade}"/>
      <path data-part="shine" d="${WINGS}" fill="${C.glow}" opacity="0"/></g></g>
</svg>`,
  glyph: `
  <g data-part="cap">
    <path d="${CROWN}"/>
    <path class="gap" d="${BAND}"/><path d="${BAND}"/>
    <path class="gap" d="${VISOR}"/><path d="${VISOR}"/>
    <g data-part="badge"><path class="ko" d="${WINGS}"/>
      <path data-part="shine" class="lit" d="${WINGS}" opacity="0"/></g></g>`,
  line: `
  <g data-part="cap">
    <path class="s" d="${CROWN}"/>
    <path class="s" d="${BAND}"/>
    <path class="s" d="${VISOR}"/>
    <g data-part="badge"><path class="s lt" d="${WINGS}"/>
      <path data-part="shine" class="lit" d="${WINGS}" opacity="0"/></g></g>`,
  parts: { cap: null, badge: "cap", shine: "badge" },
  motion: [
    { verb: "open", part: "cap", hinge: [8, 34], angle: -12, lift: [0, -3], hold: 420, material: "soft" },
    { verb: "light", sfx: "sparkle", glow: "shine", hold: 300, delay: 220 },
  ],
  pen: { 0: [39.8, 6.5], 1: "M12.3 25.5 L35.7 25.5", 2: "M39.81 32.47 L31.9 33.23 Q24 34 16.1 33.23 L8.19 32.47" },
};
