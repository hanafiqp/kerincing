import { solid, gloss } from "./kit.js";
const C = { base: "#E8507A", shade: "#BF3359", light: "#FFDCE6" };
// Bib apron hanging from its neck loop on a peg: bib, waist ties, wide skirt with a front pocket.
// It sways on the peg; the ties swing a beat behind.
const APRON = "M16 10 H32 V17 C32 20.5 35 22 38 22 V38 A4 4 0 0 1 34 42 H14 A4 4 0 0 1 10 38 V22 C13 22 16 20.5 16 17 Z";
const LOOP = "M17 11 C17 3.5 31 3.5 31 11";
const LOOP_G = "M15.7 11 C15.7 1.8 32.3 1.8 32.3 11 H29.7 C29.7 5.2 18.3 5.2 18.3 11 Z";
const POCKET = "M17 28 H31 V32 A3 3 0 0 1 28 35 H20 A3 3 0 0 1 17 32 Z";
const TIE_L = "M10.6 21.8 L5 25.6 L3.8 30.4 L6.2 30.8 L7.3 27.2 L10.6 24.8 Z";
const TIE_R = "M37.4 21.8 L43 25.6 L44.2 30.4 L41.8 30.8 L40.7 27.2 L37.4 24.8 Z";
export default {
  name: "apron", label: "Apron", group: "Kitchen", story: "Apron sways on its peg, ties swing", color: C.base,
  body: "cloth", size: 1.1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="apron">
    <path d="${LOOP}" fill="none" stroke="${C.shade}" stroke-width="2.6" stroke-linecap="round"/>
    <g data-part="ties"><path d="${TIE_L}" fill="${C.shade}"/><path d="${TIE_R}" fill="${C.shade}"/></g>
    ${solid(APRON, C, 1.6)}
    <path class="dt" d="M10 23 H38" fill="none" stroke="${C.shade}" stroke-width="1.8"/>
    <path d="${POCKET}" fill="${C.light}"/>
    <path class="dt" d="M24 28 V35" fill="none" stroke="${C.shade}" stroke-width="1.6"/>
    ${gloss(19, 12.5, 5)}</g>
  <circle cx="24" cy="5" r="1.8" fill="${C.shade}"/>
</svg>`,
  glyph: `
  <g data-part="apron">
    <path d="${LOOP_G}"/>
    <g data-part="ties"><path d="${TIE_L}"/><path d="${TIE_R}"/></g>
    <path class="gap" d="${APRON}"/><path d="${APRON}"/><path class="ko" d="${POCKET}"/></g>
  <circle cx="24" cy="5" r="1.8"/>`,
  line: `
  <g data-part="apron">
    <path d="${LOOP}"/>
    <g data-part="ties"><path d="M10.5 23 C7.5 23.5 5.5 26 4.8 30"/><path d="M37.5 23 C40.5 23.5 42.5 26 43.2 30"/></g>
    <path class="s" d="${APRON}"/><path class="s lt" d="${POCKET}"/></g>
  <circle class="dot" cx="24" cy="5" r="1.5"/>`,
  parts: { apron: null, ties: "apron" },
  motion: [{ verb: "ring", part: "apron", pivot: [24, 5], style: "swing", amp: 8, cycles: 2, tone: "none", sfx: "rustle", lag: { part: "ties", pivot: [24, 23], amp: 10 } }],
  pen: { 3: [38.6, 7.4] },
};
