import { solid, gloss } from "./kit.js";
const C = { base: "#22B8CF", shade: "#118A9E", light: "#D3F4F9" };
// Cobbler shaker: a tapered cup, a domed strainer lid and a small cap. It is shaken hard; the ice inside ticks.
const CUP = "M12.5 21 H35.5 L32.6 40.6 A3 3 0 0 1 29.6 43.2 H18.4 A3 3 0 0 1 15.4 40.6 Z";
const LID = "M12 22 V19 C12 15.5 17 13.2 20.5 12.5 H27.5 C31 13.2 36 15.5 36 19 V22 Z";
const CAP = "M20 13 V8 A2.5 2.5 0 0 1 22.5 5.5 H25.5 A2.5 2.5 0 0 1 28 8 V13 Z";
const BAND = "M12 22 H36 V24 A1.5 1.5 0 0 1 34.5 25.5 H13.5 A1.5 1.5 0 0 1 12 24 Z";
export default {
  name: "cocktail-shaker", label: "Cocktail shaker", group: "Restaurant & bar", story: "Shaker shakes, ice rattles inside", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="shaker">
    ${solid(CUP, C, 1.6)}
    <rect class="hl" x="17" y="28" width="2" height="11" rx="1" fill="#fff" opacity=".4"/>
    ${solid(CAP, C, 1)}
    ${solid(LID, C, 1.2)}
    <path d="${BAND}" fill="${C.shade}"/>
    <rect class="dt" x="22" y="17" width="4" height="1.6" rx=".8" fill="${C.light}"/>
    ${gloss(16, 17, 3)}</g>
</svg>`,
  glyph: `
  <g data-part="shaker">
    <path d="${CUP}"/>
    <path d="${CAP}"/>
    <path class="gap" d="${LID}"/><path d="${LID}"/>
    <rect class="ko" x="12" y="22.8" width="24" height="2"/></g>`,
  line: `
  <g data-part="shaker">
    <path class="s" d="${CUP}"/>
    <path class="s" d="${CAP}"/>
    <path class="s lt" d="${LID}"/></g>`,
  parts: { shaker: null },
  motion: [{ verb: "ring", sfx: "ice", part: "shaker", pivot: [24, 26], style: "swing", amp: 16, cycles: 4, tone: "tick" }],
  pen: { 0: [31.4, 6.1] },
};
