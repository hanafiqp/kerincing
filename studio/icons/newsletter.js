import { solid, gloss } from "./kit.js";
const C = { base: "#F43F5E", shade: "#CF2443", light: "#FFE0E6", accent: "#FFC940", accentShade: "#D99E14" };
const PAPER = { base: "#FFFDF8", shade: "#DCD4C6" };
// Open envelope with this week's newsletter: a sheet with a masthead and a picture, sliding up out of the pocket.
const BACK = "M5 22 L21.2 10.4 A4.8 4.8 0 0 1 26.8 10.4 L43 22 V39 A3 3 0 0 1 40 42 H8 A3 3 0 0 1 5 39 Z";
const POCKET = "M5 23 L21.6 33.4 A4.5 4.5 0 0 0 26.4 33.4 L43 23 V39 A3 3 0 0 1 40 42 H8 A3 3 0 0 1 5 39 Z";
const SHEET = `x="10.5" y="9" width="27" height="27" rx="2"`;
const MAST = `x="14" y="12.5" width="20" height="5" rx="1.8"`;
export default {
  name: "newsletter", label: "Newsletter", group: "Communication", story: "This week's issue slides out, rustling", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BACK}" fill="${C.shade}"/>
  <g data-part="sheet"><rect ${SHEET} fill="${PAPER.base}"/>
    <rect ${MAST} fill="${C.accent}"/>
    <rect class="dt" x="14" y="20.5" width="8" height="6" rx="1.2" fill="${C.light}"/>
    <rect class="dt" x="24.5" y="20.5" width="9.5" height="1.8" rx=".9" fill="${PAPER.shade}"/><rect class="dt" x="24.5" y="24.5" width="7" height="1.8" rx=".9" fill="${PAPER.shade}"/></g>
  ${solid(POCKET, C, 1.6)}
  ${gloss(7, 36, 6)}
</svg>`,
  glyph: `
  <path d="${BACK}"/>
  <g data-part="sheet"><rect class="gap" ${SHEET}/><rect class="ko" ${SHEET}/><rect ${MAST}/>
    <rect class="dt" x="14" y="20.5" width="8" height="6" rx="1.2"/></g>
  <path class="gap" d="${POCKET}"/><path d="${POCKET}"/>`,
  line: `
  <path class="s" d="${BACK}"/>
  <g data-part="sheet"><rect class="s lt" ${SHEET}/><rect class="s ac" ${MAST}/><path class="dt" d="M15 22.5 H26"/></g>
  <path class="s" d="${POCKET}"/>`,
  parts: { sheet: null },
  motion: [{ verb: "slide", sfx: "rustle", part: "sheet", by: [0, -6], hold: 650, material: "none" }],
  pen: { 2: "M15.3 15 L32.7 15", 4: [24.8, 7.4] },
};
