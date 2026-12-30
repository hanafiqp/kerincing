import { solid, gloss } from "./kit.js";
const C = { base: "#E8478B", shade: "#BF2B6B", light: "#FFE0EE", bottle: "#5AA05A", bottleShade: "#3E7A3E", tag: "#FFC94D", tagShade: "#D99A1A" };
// Paper shopping bag with rope handles, a bottle peeking out and a round tax-free sticker on the front.
const BAG = "M11 17 H37 A2 2 0 0 1 39 18.9 L40.4 40 A3 3 0 0 1 37.4 43 H10.6 A3 3 0 0 1 7.6 40 L9 18.9 A2 2 0 0 1 11 17 Z";
const HANDLES = "M15 18 V14 A5 5 0 0 1 25 14 V18 M23 18 V14 A5 5 0 0 1 33 14 V18";
const BOTTLE = "M18.5 5 H21.5 V9 C23 10 23.5 11 23.5 13 V20 H16.5 V13 C16.5 11 17 10 18.5 9 Z";
const TAG = "M31 29.5 A4.5 4.5 0 1 0 31 38.5 A4.5 4.5 0 1 0 31 29.5 Z";
export default {
  name: "duty-free-bag", label: "Duty-free bag", group: "Airport", story: "Bag swings, sticker pops", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bag">
    <path d="${HANDLES}" fill="none" stroke="${C.shade}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="${BOTTLE}" fill="${C.bottle}"/><rect class="dt" x="18.5" y="5" width="3" height="2" fill="${C.tag}"/>
    ${solid(BAG, C, 1.6)}
    <rect class="dt" x="9" y="17" width="30" height="2.4" fill="${C.shade}" opacity=".5"/>
    ${gloss(12, 22, 10)}
    <g data-part="tag">${solid(TAG, { base: C.tag, shade: C.tagShade }, 1)}<circle class="dt" cx="31" cy="34" r="1.8" fill="${C.light}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="bag">
    <path d="M13.8 18 V14 A6.2 6.2 0 0 1 26.2 14 V18 H23.8 V14 A3.8 3.8 0 0 0 16.2 14 V18 Z"/><path d="M21.8 18 V14 A6.2 6.2 0 0 1 34.2 14 V18 H31.8 V14 A3.8 3.8 0 0 0 24.2 14 V18 Z"/>
    <path class="gap" d="${BOTTLE}"/><path d="${BOTTLE}"/>
    <path class="gap" d="${BAG}"/><path d="${BAG}"/>
    <g data-part="tag"><path class="ko" d="${TAG}"/><circle cx="31" cy="34" r="1.6"/></g></g>`,
  line: `
  <g data-part="bag">
    <path d="${HANDLES}"/>
    <path class="s lt" d="${BOTTLE}"/>
    <path class="s" d="${BAG}"/>
    <g data-part="tag"><path class="s lt" d="${TAG}"/></g></g>`,
  parts: { bag: null, tag: "bag" },
  motion: [
    { verb: "ring", part: "bag", pivot: [24, 8], style: "swing", amp: 7, cycles: 2, tone: "none" },
    { verb: "pop", sfx: "sparkle", part: "tag", scale: 1.3, delay: 300 },
  ],
  pen: { 2: [30.8, 7.4] },
};
