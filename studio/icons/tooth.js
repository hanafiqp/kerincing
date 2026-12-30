import { solid } from "./kit.js";
const C = { base: "#22C7C7", shade: "#119C9C", light: "#D8F7F7", enamel: "#FFFFFF", enamelShade: "#CBEDEF" };
// A happy molar: two roots, a soft crown. It wiggles clean and a sparkle pops at its corner.
const TOOTH = "M14 7 C18 7 20 9 24 9 C28 9 30 7 34 7 C39.5 7 42 11.5 41 18 C40 24 37 27 36.5 33 C36 38 35 43 31.5 43 C28 43 28 33 24 33 C20 33 20 43 16.5 43 C13 43 12 38 11.5 33 C11 27 8 24 7 18 C6 11.5 8.5 7 14 7 Z";
const SHINE = "M11.5 17 C11.5 13.5 13 11.5 16 11.2";
const STAR = "M39 2.5 Q40.2 8.3 46 9.5 Q40.2 10.7 39 16.5 Q37.8 10.7 32 9.5 Q37.8 8.3 39 2.5 Z";
export default {
  name: "tooth", label: "Tooth", group: "Health", story: "Tooth wiggles, a sparkle pops", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tooth">${solid(TOOTH, { base: C.enamel, shade: C.enamelShade }, 1.6)}
    <path class="hl" d="${SHINE}" fill="none" stroke="${C.light}" stroke-width="2.2" stroke-linecap="round"/>
    <path class="dt" d="M20 22 Q24 25 28 22" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/></g>
  <g data-part="sparkle">${solid(STAR, C, 1)}</g>
</svg>`,
  glyph: `
  <g data-part="tooth"><path d="${TOOTH}"/><path class="ko dt" d="M10.6 17 C10.6 12.8 12.5 10.4 16 10.1 V12.3 C13.8 12.6 12.6 14.3 12.6 17 Z"/></g>
  <g data-part="sparkle"><path class="gap" d="${STAR}"/><path d="${STAR}"/></g>`,
  line: `
  <g data-part="tooth"><path class="s lt" d="${TOOTH}"/><path class="dt" d="${SHINE}"/></g>
  <g data-part="sparkle"><path class="s" d="${STAR}"/></g>`,
  parts: { tooth: null, sparkle: null },
  motion: [
    { verb: "ring", part: "tooth", pivot: [24, 43], style: "swing", amp: 7, cycles: 2, tone: "none" },
    { verb: "pop", sfx: "sparkle", part: "sparkle", scale: 1.5, delay: 260 },
  ],
  pen: { 0: [41.6, 7.4] },
};
