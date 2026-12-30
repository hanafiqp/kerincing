import { solid, gloss } from "./kit.js";
const C = { base: "#FFB020", shade: "#D98A00", light: "#FFF0C2", pillow: "#FBF7EF", pillowShade: "#DED3BF" };
// A plump white pillow with a gold-wrapped chocolate left on it at turndown.
const PILLOW = "M8.5 14.5 C15 11.5 33 11.5 39.5 14.5 C42.8 21 42.8 30 39.5 36.5 C33 39.5 15 39.5 8.5 36.5 C5.2 30 5.2 21 8.5 14.5 Z";
const END_L = "M19 25 L12.3 20.6 A1.5 1.5 0 0 0 10 21.9 V28.1 A1.5 1.5 0 0 0 12.3 29.4 Z";
const END_R = "M29 25 L35.7 20.6 A1.5 1.5 0 0 1 38 21.9 V28.1 A1.5 1.5 0 0 1 35.7 29.4 Z";
const CANDY = "M24 19.5 C28 19.5 31 22 31 25 C31 28 28 30.5 24 30.5 C20 30.5 17 28 17 25 C17 22 20 19.5 24 19.5 Z";
export default {
  name: "turndown-chocolate", label: "Turndown chocolate", group: "Concierge", story: "Chocolate on the pillow pops, sparkles", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(PILLOW, { base: C.pillow, shade: C.pillowShade }, 1.8)}
  <path class="dt" d="M10 16.5 Q13 18 13.5 21 M38 16.5 Q35 18 34.5 21 M10 34.5 Q13 33 13.5 30 M38 34.5 Q35 33 34.5 30" fill="none" stroke="${C.pillowShade}" stroke-width="1.6" stroke-linecap="round"/>
  <g data-part="candy">
    <path d="${END_L}" fill="${C.shade}"/><path d="${END_R}" fill="${C.shade}"/>
    ${solid(CANDY, C, 1.2)}${gloss(20.5, 22, 5)}</g>
</svg>`,
  glyph: `
  <path d="${PILLOW}"/>
  <g data-part="candy"><path class="ko" d="${END_L}"/><path class="ko" d="${END_R}"/><path class="ko" d="${CANDY}"/>
    <path d="M24 21.5 C26.6 21.5 28.6 23 28.6 25 C28.6 27 26.6 28.5 24 28.5 C21.4 28.5 19.4 27 19.4 25 C19.4 23 21.4 21.5 24 21.5 Z"/></g>`,
  line: `
  <path class="s lt" d="${PILLOW}"/><path class="dt" d="M11 17 Q13 18.5 13.5 21 M37 17 Q35 18.5 34.5 21"/>
  <g data-part="candy"><path class="s" d="${END_L}"/><path class="s" d="${END_R}"/><path class="s" d="${CANDY}"/></g>`,
  parts: { candy: null },
  motion: [{ verb: "pop", sfx: "sparkle", part: "candy", scale: 1.22, beats: 2, gap: 120 }],
  pen: { 0: [21.8, 7.4] },
};
