import { solid } from "./kit.js";
const C = { base: "#7C8CFF", shade: "#5361D1", light: "#FFF3DE", cuff: "#FFC257" };
// Winter gloves: one glove in front, its mirror twin peeking out behind.
const HAND = "M16 34 V14.6 A2.4 2.4 0 0 1 20.8 14.6 V10.6 A2.4 2.4 0 0 1 25.6 10.6 V10 A2.4 2.4 0 0 1 30.4 10 V13.4 A2.4 2.4 0 0 1 35.2 13.4 V21.6 L38.2 18 A2.7 2.7 0 0 1 42.6 21 L36.6 30 C35.6 31.4 35.2 32.4 35.2 34 Z";
const CUFF = "M16.6 32 H34.6 A2.4 2.4 0 0 1 37 34.4 V39.6 A2.4 2.4 0 0 1 34.6 42 H16.6 A2.4 2.4 0 0 1 14.2 39.6 V34.4 A2.4 2.4 0 0 1 16.6 32 Z";
const SLITS = "M20.8 14.6 V20 M25.6 12 V20 M30.4 13.4 V20";
const KO_SLITS = "M20.1 12 H21.5 V20 H20.1 Z M24.9 9 H26.3 V20 H24.9 Z M29.7 10 H31.1 V20 H29.7 Z"; // glyph copy of SLITS
const F = `transform="translate(6.8 6.4) scale(.83) rotate(7 24 40)"`, B = `transform="translate(42 5.8) scale(-.83 .83) rotate(13 24 40)"`;
export default {
  name: "gloves", label: "Gloves", group: "Clothing", story: "A pair of gloves waves hello", color: C.base, accent: C.cuff,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="back"><g ${B}><path d="${HAND}" fill="${C.shade}"/><path d="${CUFF}" fill="#D9952F"/></g></g>
  <g data-part="front"><g ${F}>${solid(HAND, C, 1)}
    <path d="${SLITS}" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <path d="${CUFF}" fill="${C.cuff}"/><path class="dt" d="M20 35 V39 M25.6 35 V39 M31.2 35 V39" stroke="#D9952F" stroke-width="1.8" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  <g data-part="back"><g ${B}><path d="${HAND}"/><path class="ko" d="${KO_SLITS}"/><path class="gap" d="${CUFF}"/><path d="${CUFF}"/></g></g>
  <g data-part="front"><g ${F}><path class="gap" d="${HAND}"/><path d="${HAND}"/>
    <path class="ko" d="${KO_SLITS}"/>
    <path class="gap" d="${CUFF}"/><path d="${CUFF}"/></g></g>`,
  line: `
  <g data-part="back"><g ${B}><path class="s" d="${HAND}"/><path class="s ac" d="${CUFF}"/></g></g>
  <g data-part="front"><g ${F}><path class="s" d="${HAND}"/><path d="${SLITS}"/><path class="s ac" d="${CUFF}"/></g></g>`,
  parts: { back: null, front: null },
  motion: [{ verb: "ring", part: "front", pivot: [26, 41], amp: 12, cycles: 2, tone: "none", sfx: "rustle", lag: { part: "back", pivot: [22, 41], amp: 10 } }],
  pen: { 0: [56, 7.4] },
};
