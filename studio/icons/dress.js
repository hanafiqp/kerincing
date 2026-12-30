import { solid } from "./kit.js";
const C = { base: "#FF6FA8", shade: "#D1467F", light: "#FFE0EC", sash: "#FFC94D", sashShade: "#D99A1A" };
// Sleeveless summer dress. The skirt hangs from the waist and swings on its own; the bow sits on the sash.
const BODICE = "M16 5 H20 C20 10 28 10 28 5 H32 C32 9.5 32.4 11.5 33.6 13.5 L31.2 23 H16.8 L14.4 13.5 C15.6 11.5 16 9.5 16 5 Z";
const SKIRT = "M17.4 19 H30.6 C32.6 26.5 37 32.5 42.4 36.4 C43.4 37.2 43.2 38.4 42.2 39 C37 42 30.6 43 24 43 C17.4 43 11 42 5.8 39 C4.8 38.4 4.6 37.2 5.6 36.4 C11 32.5 15.4 26.5 17.4 19 Z";
const SASH = "M17.6 18.8 H30.4 A1.4 1.4 0 0 1 31.8 20.2 V22 A1.4 1.4 0 0 1 30.4 23.4 H17.6 A1.4 1.4 0 0 1 16.2 22 V20.2 A1.4 1.4 0 0 1 17.6 18.8 Z";
const TAILS = "M22.6 21 H25.4 L29.2 30.6 L25.6 31.8 L24 27.4 L22.4 31.8 L18.8 30.6 Z";
export default {
  name: "dress", label: "Dress", group: "Clothing", story: "Skirt swishes, sash tails flutter", color: C.base, accent: C.sash,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="skirt">${solid(SKIRT, C, 1.2)}
    <path class="dt" d="M19.5 28 C18.5 33 16.5 37 14 40.5 M28.5 28 C29.5 33 31.5 37 34 40.5" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/></g>
  <path d="${BODICE}" fill="${C.base}"/>
  <path class="dt" d="M20 5 C20 10 28 10 28 5 H30 C30 12.6 18 12.6 18 5 Z" fill="${C.light}"/>
  <g data-part="tails"><path d="${TAILS}" fill="${C.sashShade}"/></g>
  <path d="${SASH}" fill="${C.sash}"/>
</svg>`,
  glyph: `
  <g data-part="skirt"><path d="${SKIRT}"/></g>
  <path d="${BODICE}"/>
  <g data-part="tails"><path class="ko" d="${TAILS}"/></g>
  <path class="ko" d="M15 19 H33 V22.4 H15 Z"/>`,
  line: `
  <g data-part="skirt"><path class="s" d="${SKIRT}"/></g>
  <path class="s" d="${BODICE}"/>
  <g data-part="tails"><path class="s ac" d="${TAILS}"/></g>
  <path class="s ac" d="${SASH}"/>`,
  parts: { skirt: null, tails: null },
  motion: [{ verb: "ring", part: "skirt", pivot: [24, 20], amp: 8, cycles: 2, tone: "none", sfx: "swoosh", lag: { part: "tails", pivot: [24, 21], amp: 16 } }],
  pen: { 0: [24.2, 7], 3: "M17.5 21.1 L30.5 21.1" },
};
