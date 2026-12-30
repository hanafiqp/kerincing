import { solid, gloss } from "./kit.js";
const C = { base: "#D4673A", shade: "#AD4A21", light: "#FFE0CC", mane: "#FFE9B8", maneShade: "#E8C77E" };
// Horse head and neck in profile, facing left: a long face with a rounded muzzle, one pricked ear,
// a flaxen mane down the back of the neck. The horse tosses its head: neigh.
const HEAD = "M22 44 C22 38 21.5 34 21 31 C19 32.5 16 33 13 32.5 L8.5 31.5 C5.5 31 4.5 28 5.2 25.5 L6.5 22 L16 10.5 C17.5 8.7 19.5 8 21.5 8 L22.5 3.5 Q23 2.5 24 3.4 L26.5 7.5 C33 9 37.5 15 39 24 L41 44 Z";
const MANE = "M26 7.6 C34 8.5 40.5 14 42.2 24 L44 44 H38.6 L36.8 26 C35.8 19 32 13.5 26.8 11 Z";
export default {
  name: "horse", label: "Horse", group: "Pets & farm", story: "Horse tosses its head, mane swings: neigh", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="head">${solid(HEAD, C, 1.4)}
    <path class="dt" d="M6 28.5 C7.5 30 10 30.5 12 30" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <circle cx="10" cy="26.6" r="1.2" fill="${C.shade}"/>
    <circle cx="18.5" cy="15.5" r="1.8" fill="#2A1E1A"/><circle class="dt" cx="19" cy="15" r=".5" fill="#fff"/>
    <g data-part="mane">${solid(MANE, { base: C.mane, shade: C.maneShade }, 1)}
      <path class="dt" d="M30 12 C35 15 38 20 39 26 M39.5 30 L40.5 40" fill="none" stroke="${C.maneShade}" stroke-width="1.6" stroke-linecap="round"/></g>
    ${gloss(13, 15.5, 4)}</g>
</svg>`,
  glyph: `
  <g data-part="head"><path d="${HEAD}"/>
    <circle class="ko" cx="18.5" cy="15.5" r="1.9"/><circle class="ko dt" cx="10" cy="26.6" r="1.2"/>
    <g data-part="mane"><path class="gap" d="${MANE}"/><path d="${MANE}"/></g></g>`,
  line: `
  <g data-part="head"><path class="s" d="${HEAD}"/>
    <circle class="dot" cx="18.5" cy="15.5" r="1.2"/><circle class="dot" cx="10.4" cy="26.8" r="1"/>
    <g data-part="mane"><path class="s lt" d="${MANE}"/></g></g>`,
  parts: { head: null, mane: "head" },
  face: { part: "head", x: 17.5, y: 16, s: 0.7 },
  motion: [
    { verb: "ring", sfx: "neigh", part: "head", pivot: [31, 44], style: "swing", amp: 8, cycles: 2, tone: "none", lag: { part: "mane", pivot: [27, 9], amp: 4 } },
  ],
  pen: { 0: [119, 7.4], 3: "M27.95 7.54 L36.21 16.21 L38.01 20.15 Q38.82 21.92 39.19 23.83 Q39.57 25.74 39.75 27.68 L41.2 42.96" },
};
