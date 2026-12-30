import { solid, gloss } from "./kit.js";
const C = { base: "#8577F5", shade: "#5F50CE", light: "#E9E6FF", band: "#FFC93C" };
// Someone who does not want to be known: only a hat and a pair of round glasses.
const CROWN = "M17 4.5 C19.5 4.5 21.5 6 24 6 C26.5 6 28.5 4.5 31 4.5 C33.6 4.5 34.6 6.4 35.2 9 L37 19 H11 L12.8 9 C13.4 6.4 14.4 4.5 17 4.5 Z";
const BRIM = "M8 17.5 H40 A4 4 0 0 1 40 25.5 H8 A4 4 0 0 1 8 17.5 Z";
const LENS = [13.5, 34.5], CY = 36, R = 7.8;
const BRIDGE = "M20.6 34.5 A4.6 4.6 0 0 1 27.4 34.5";
export default {
  name: "incognito", label: "Incognito", group: "Browser & web", story: "Hat tips up, glasses bob", color: C.base, accent: C.band,
  body: "cloth", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="hat">${solid(CROWN, C, 1)}${solid(BRIM, C, 1.4)}<rect class="dt" x="12" y="14.2" width="24" height="3.4" fill="${C.band}"/>
    <path class="hl" d="M16.5 8.6 L15.8 12.2" stroke="#fff" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/></g>
  <g data-part="glasses"><path d="${BRIDGE}" fill="none" stroke="${C.shade}" stroke-width="3" stroke-linecap="round"/>
    ${LENS.map((x) => `<circle cx="${x}" cy="${CY}" r="${R}" fill="${C.shade}"/><circle cx="${x}" cy="${CY}" r="4.9" fill="${C.light}"/>`).join("")}</g>
</svg>`,
  glyph: `
  <g data-part="hat"><path d="${CROWN}"/><path class="gap" d="${BRIM}"/><path d="${BRIM}"/></g>
  <g data-part="glasses"><rect x="19.5" y="33" width="9" height="3.2"/>
    ${LENS.map((x) => `<circle cx="${x}" cy="${CY}" r="${R}"/><circle class="ko" cx="${x}" cy="${CY}" r="4.4"/>`).join("")}</g>`,
  line: `
  <g data-part="hat"><path class="s" d="${CROWN}"/><path class="s" d="${BRIM}"/></g>
  <g data-part="glasses"><path d="${BRIDGE}"/>${LENS.map((x) => `<circle class="s lt" cx="${x}" cy="${CY}" r="${R - 0.3}"/>`).join("")}</g>`,
  parts: { hat: null, glasses: null },
  glass: { front: ["hat"], back: ["glasses"] },
  motion: [
    { verb: "open", part: "hat", hinge: [41, 22], angle: 13, hold: 320, material: "soft", sfx: "shrink" },
    { verb: "slide", sfx: "none", part: "glasses", by: [0, -2.5], hold: 200, delay: 160, material: "none" },
  ],
  pen: { 0: [16.4, 6.2], 1: [15.2, 6.5] },
};
