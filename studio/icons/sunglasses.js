const C = { base: "#8B5CF6", shade: "#6538D0", lens: "#FFB52E", clear: "#EAF6FF" };
// Browline sunglasses with flip-up lenses: the amber pair hinges under the brows, a clear pair stays in the frame.
const LENS = "M4.4 15 H21 V21.4 C21 29.6 18.4 34 14.4 34 H11.4 C7 34 4.4 28.6 4.4 21.4 Z";
const INNER = "M7 17.6 H18.4 V21.4 C18.4 28 16.6 31.4 14.4 31.4 H11.4 C8.8 31.4 7 27 7 21.4 Z";
const BROW = "M2.6 13 C2.4 11.6 3.4 10.6 4.8 10.8 L19.4 12.6 C21.6 12.9 22.6 14.2 22.6 16.2 V17 A2 2 0 0 1 20.6 19 H6.4 A2.6 2.6 0 0 1 3.9 17.2 Z";
const BRIDGE = "M20 15 C22.4 12.6 25.6 12.6 28 15 V20 C26 17.6 22 17.6 20 20 Z";
const both = (d, x = "") => `<path ${x} d="${d}"/><g transform="translate(48 0) scale(-1 1)"><path ${x} d="${d}"/></g>`;
const GLINT = "M8.4 28.4 L13 21.4 H16.2 L10.4 30.6 Z M31.4 28.4 L36 21.4 H39.2 L33.4 30.6 Z";
export default {
  name: "sunglasses", label: "Sunglasses", group: "Clothing", story: "Tinted lenses flip up, drop, glint", color: C.base, accent: C.lens, glowColor: "#ffffff",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BRIDGE}" fill="${C.shade}"/>
  ${both(LENS, `fill="${C.shade}"`)}${both(INNER, `fill="${C.clear}"`)}
  <g data-part="shades">${both(LENS, `fill="${C.lens}"`)}
    <path class="dt" d="M9 27 L12.6 22 M32 27 L35.6 22" fill="none" stroke="#fff" stroke-opacity=".6" stroke-width="2.2" stroke-linecap="round"/>
    <path data-part="glint" d="${GLINT}" fill="#fff" opacity="0"/></g>
  <g class="sh" transform="translate(0 1.4)">${both(BROW, `fill="${C.shade}"`)}</g>${both(BROW, `fill="${C.base}"`)}
</svg>`,
  glyph: `
  <path d="${BRIDGE}"/>${both(LENS)}${both(INNER, `class="ko"`)}
  <g data-part="shades">${both(LENS)}<path data-part="glint" class="lit" d="${GLINT}" opacity="0"/></g>
  ${both(BROW, `class="gap"`)}<path d="${BRIDGE}"/>${both(BROW)}`,
  line: `
  <path class="s" d="${BRIDGE}"/>${both(LENS, `class="s lt"`)}
  <g data-part="shades">${both(LENS, `class="s ac"`)}<path data-part="glint" class="lit" d="${GLINT}" opacity="0"/></g>
  ${both(BROW, `class="s"`)}`,
  parts: { shades: null, glint: "shades" },
  motion: [
    { verb: "open", part: "shades", hinge: [24, 16], mode: "fold", fold: -0.62, hold: 340, sfx: "click", sfxAt: 700 },
    { verb: "light", glow: "glint", tone: "none", hold: 260, sfx: "sparkle", delay: 800 },
  ],
  pen: { 6: [8.6, 5.6], 7: [5, 5.6] },
};
