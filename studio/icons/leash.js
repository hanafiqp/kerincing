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
};
