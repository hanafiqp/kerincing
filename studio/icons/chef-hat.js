import { solid, gloss } from "./kit.js";
const C = { base: "#FF7A45", shade: "#D9541F", light: "#FFE3D6", cloth: "#FFFBF3", clothShade: "#E8DCC8" };
// Chef's toque: a puffy pleated top on a stiff band. It hops and the puff swells.
const PUFF = "M14 29 C9 28 6 24 7.5 19.5 C9 15.5 13 14.5 15.5 15.5 C16.5 10 20 7 24 7 C28 7 31.5 10 32.5 15.5 C35 14.5 39 15.5 40.5 19.5 C42 24 39 28 34 29 Z";
const BAND = "M14 28 H34 V39 A3 3 0 0 1 31 42 H17 A3 3 0 0 1 14 39 Z";
export default {
  name: "chef-hat", label: "Chef hat", group: "Restaurant & bar", story: "Toque hops, puff swells up", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="hat">
    <g data-part="puff">${solid(PUFF, { base: C.cloth, shade: C.clothShade }, 1.2)}
      <path class="dt" d="M19 22 C19.5 19 20.5 17 22 15.5 M29 22 C28.5 19 27.5 17 26 15.5" fill="none" stroke="${C.clothShade}" stroke-width="1.6" stroke-linecap="round"/>
      ${gloss(12, 19, 4)}</g>
    ${solid(BAND, C, 1.4)}
    <rect class="dt" x="19" y="31" width="1.6" height="8" rx=".8" fill="${C.shade}"/><rect class="dt" x="27.4" y="31" width="1.6" height="8" rx=".8" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <g data-part="hat">
    <g data-part="puff"><path d="${PUFF}"/></g>
    <path class="gap" d="${BAND}"/><path d="${BAND}"/>
    <rect class="ko dt" x="19" y="31" width="1.8" height="8" rx=".9"/><rect class="ko dt" x="27.2" y="31" width="1.8" height="8" rx=".9"/></g>`,
  line: `
  <g data-part="hat">
    <g data-part="puff"><path class="s lt" d="${PUFF}"/></g>
    <path class="s" d="${BAND}"/><path class="dt" d="M24 31.5 V38.5"/></g>`,
  parts: { hat: null, puff: "hat" },
  motion: [
    { verb: "slide", part: "hat", by: [0, -4], material: "none", hold: 140 },
    { verb: "pop", sfx: "boing", part: "puff", scale: 1.14, origin: "50% 100%", delay: 60 },
  ],
  pen: { 0: [41, 6.6] },
};
