import { solid, gloss } from "./kit.js";
const C = { base: "#8E6CF0", shade: "#6A4CD0", light: "#E6DEFF", clip: "#FFC83D", clipShade: "#D99E12" };
// Dog leash: a big hand loop, a wide flat strap that bends once and hangs down,
// a brass snap hook at the end. A tug lifts it, and the clip swings and clinks.
const LOOP = "M4.5 13.5 A10.5 10 0 1 1 25.5 13.5 A10.5 10 0 1 1 4.5 13.5 Z M10 13.5 A5 4.6 0 1 0 20 13.5 A5 4.6 0 1 0 10 13.5 Z";
const STRAP = "M11 20.5 A10.5 9.5 0 0 0 21.5 30 H26 A3 3 0 0 1 29 33 V35 H37 V33 A11 11 0 0 0 26 22 H22 A3 2.5 0 0 1 19 19.5 Z";
const CLIP = "M29.8 31 H37 A1.5 1.5 0 0 1 38.5 32.5 V37 A7.7 7.7 0 0 1 23.1 37 A2.2 2.2 0 0 1 27.5 37 A3.3 3.3 0 0 0 34.1 37 V34.6 H29.8 A1.3 1.3 0 0 1 28.5 33.3 V32.3 A1.3 1.3 0 0 1 29.8 31 Z";
export default {
  name: "leash", label: "Leash", group: "Pets & farm", story: "Leash tugs up, snap clip swings and clinks", color: C.base, accent: C.clip,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="leash">
    ${solid(STRAP, C, 1.2)}
    ${solid(LOOP, C, 1.2).replace(/<path /g, '<path fill-rule="evenodd" ')}
    <path class="dt" d="M17 25 Q19 26.2 22 26 H26 Q32 26.4 33 31" fill="none" stroke="${C.light}" stroke-width="1.6" stroke-dasharray="2 2.4" stroke-linecap="round"/>
    <g data-part="clip">${solid(CLIP, { base: C.clip, shade: C.clipShade }, 1)}</g>
    ${gloss(10.5, 6, 6)}</g>
</svg>`,
  glyph: `
  <g data-part="leash"><path d="${STRAP}"/>
    <path class="gap" d="${LOOP}" fill-rule="evenodd"/><path d="${LOOP}" fill-rule="evenodd"/>
    <g data-part="clip"><path class="gap" d="${CLIP}"/><path d="${CLIP}"/></g></g>`,
  line: `
  <g data-part="leash"><path class="s" d="${STRAP}"/>
    <path class="s" d="${LOOP}" fill-rule="evenodd"/>
    <g data-part="clip"><path class="s ac" d="${CLIP}"/></g></g>`,
  parts: { leash: null, clip: "leash" },
  face: { part: "leash", x: 24, y: 25.5, s: 0.6 },
  motion: [
    { verb: "slide", sfx: "none", part: "leash", by: [0, -3], hold: 90, material: "none" },
    { verb: "ring", sfx: "clink", sfxAt: 120, part: "clip", pivot: [33, 32], style: "swing", amp: 20, cycles: 2, tone: "none", delay: 150 },
  ],
  pen: { 0: [47, 5.6], 1: [23.6, 5.6, "M7.38 14.62 Q7.49 15.31 7.75 15.97 Q8 16.63 8.39 17.22 L8.59 17.52 Q8.95 18.06 9.41 18.52 Q9.87 18.98 10.42 19.33 L10.79 19.57 Q11.34 19.94 11.96 20.19 Q12.58 20.43 13.23 20.58 Q13.88 20.72 14.55 20.76 Q15.22 20.8 15.89 20.72 Q16.56 20.65 17.2 20.45 L17.62 20.32 Q18.26 20.12 18.84 19.81 Q19.42 19.5 19.93 19.07 L20.26 18.8 Q20.76 18.38 21.17 17.88 Q21.57 17.37 21.87 16.8 L21.9 16.74 Q22.24 16.11 22.42 15.43 L22.49 15.16 Q22.68 14.48 22.71 13.78 Q22.74 13.08 22.62 12.38 Q22.51 11.69 22.25 11.03 Q22 10.37 21.61 9.78 L21.41 9.48 Q21.05 8.94 20.59 8.48 Q20.13 8.02 19.58 7.67 L19.21 7.43 Q18.66 7.06 18.04 6.81 Q17.42 6.57 16.77 6.42 Q16.12 6.28 15.45 6.24 Q14.78 6.2 14.11 6.28 Q13.44 6.35 12.8 6.55 L12.38 6.68 Q11.74 6.88 11.16 7.19 Q10.58 7.5 10.07 7.93 L9.74 8.2 Q9.24 8.62 8.83 9.12 Q8.43 9.63 8.13 10.2 L8.1 10.26 Q7.76 10.89 7.58 11.57 L7.51 11.84 Q7.32 12.52 7.29 13.22 Q7.26 13.92 7.38 14.62 Z"] },
};
