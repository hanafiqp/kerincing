import { solid, gloss } from "./kit.js";
const C = { base: "#6C5CE7", shade: "#4B3DC2", light: "#D9D4FB", moon: "#FFD54A", brass: "#E0B04A" };
// Door hanger: a tall card with a round hole that slips over the door knob.
const HANGER = "M18 4 H30 A5 5 0 0 1 35 9 V40 A4 4 0 0 1 31 44 H17 A4 4 0 0 1 13 40 V9 A5 5 0 0 1 18 4 Z M19 13 A5 5 0 1 0 29 13 A5 5 0 1 0 19 13 Z";
// Crescent: outer circle (23,29) r7 minus inner circle (26.5,26) r6.
const MOON = "M21.96 22.08 A7 7 0 1 0 29.68 31.08 A6 6 0 0 1 21.96 22.08 Z";
export default {
  name: "do-not-disturb", label: "Do not disturb", group: "Room", story: "Hanger swings on the door knob", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="hanger">
    <g fill-rule="evenodd">${solid(HANGER, C, 1.2)}</g>
    ${gloss(15.5, 20, 3)}
    <path d="${MOON}" fill="${C.moon}"/>
    <path class="dt" d="M28.5 21 H31.5 L28.5 24.5 H31.5" fill="none" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>
    <rect class="dt" x="17" y="38.5" width="14" height="1.6" rx=".8" fill="${C.light}" opacity=".7"/></g>
  <circle cx="24" cy="10.6" r="2.6" fill="${C.brass}"/>
</svg>`,
  glyph: `
  <g data-part="hanger" fill-rule="evenodd"><path d="${HANGER}"/><path class="ko" d="${MOON}"/>
    <rect class="ko dt" x="17" y="38.5" width="14" height="1.6" rx=".8"/></g>
  <circle class="gap" cx="24" cy="10.6" r="2.6"/><circle cx="24" cy="10.6" r="2.6"/>`,
  line: `
  <g data-part="hanger" fill-rule="evenodd"><path class="s" d="${HANGER}"/><path class="s lt" d="${MOON}"/><path class="dt" d="M18 39.3 H30"/></g>
  <circle class="dot" cx="24" cy="10.6" r="2.4"/>`,
  parts: { hanger: null },
  motion: [{ verb: "ring", part: "hanger", pivot: [24, 8], amp: 14, cycles: 3, tone: "none", sfx: "rattle" }],
  pen: { 1: [21.8, 6.2] },
};
