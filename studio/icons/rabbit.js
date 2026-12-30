import { solid, gloss } from "./kit.js";
const C = { base: "#FF9EC4", shade: "#E0789F", light: "#FFE3EE", nose: "#E0507F" };
// Sitting rabbit, side view facing right: a round haunch, a head with a small snout, two long ears and a cotton tail.
const BODY = "M6.5 34 C6.5 27 12 23 19.5 23 C27 23 32 28 32 34 V41.5 A2 2 0 0 1 30 43.5 H9 A2.5 2.5 0 0 1 6.5 41 Z";
const HEAD = "M23.5 20 A7.5 7.5 0 0 1 37.5 17 C39.5 18 40 20 39.5 22 C39 25 37 27.5 31 27.5 A7.5 7.5 0 0 1 23.5 20 Z";
const EAR1 = "M25.5 15 C23 9 22.8 3.8 25.6 3.6 C28.4 3.4 30.2 8.5 29.8 14.5 Z";
const EAR2 = "M30.5 14.5 C30.8 8.5 33 4 35.5 4.6 C38 5.2 36.4 11 33.8 16 Z";
const TAIL = "M3.6 31 A3.5 3.5 0 1 1 10.6 31 A3.5 3.5 0 1 1 3.6 31 Z";
export default {
  name: "rabbit", label: "Rabbit", group: "Animals", story: "Rabbit hops up, ears flop, lands", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="rabbit">
    <g data-part="ears">${solid(EAR2, C, 1)}${solid(EAR1, C, 1)}
      <path class="dt" d="M26 13 C24.6 9 24.6 6 25.8 5.8 C27 5.6 28 9 28 13 Z" fill="${C.light}"/></g>
    ${solid(BODY, C, 1.4)}
    <path d="${TAIL}" fill="${C.light}"/>
    <rect class="dt" x="26" y="40" width="7" height="3.5" rx="1.75" fill="${C.light}"/>
    ${solid(HEAD, C, 1.2)}
    <circle cx="33" cy="19" r="1.7" fill="#3B2A3F"/>
    <circle class="dt" cx="38.8" cy="20.6" r="1.1" fill="${C.nose}"/>
    ${gloss(12, 27, 6)}</g>
</svg>`,
  glyph: `
  <g data-part="rabbit">
    <g data-part="ears"><path d="${EAR2}"/><path class="gap" d="${EAR1}"/><path d="${EAR1}"/></g>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <path class="gap" d="${TAIL}"/><path d="${TAIL}"/>
    <path class="gap" d="${HEAD}"/><path d="${HEAD}"/>
    <circle class="ko" cx="33" cy="19" r="1.8"/></g>`,
  line: `
  <g data-part="rabbit">
    <g data-part="ears"><path class="s" d="${EAR2}"/><path class="s" d="${EAR1}"/></g>
    <path class="s" d="${BODY}"/><path class="s lt" d="${TAIL}"/>
    <path class="s" d="${HEAD}"/><circle class="dot" cx="33" cy="19" r="1.2"/></g>`,
  parts: { rabbit: null, ears: "rabbit" },
  face: { part: "rabbit", x: 32, y: 20, s: 0.7 },
  motion: [
    { verb: "slide", sfx: "boing", part: "rabbit", by: [0, -6], hold: 70, material: "none" },
    { verb: "ring", part: "ears", pivot: [29.5, 15], style: "swing", amp: 14, cycles: 2, tone: "none", sfx: "none", delay: 120 },
  ],
  pen: { 0: "M32.36 14.1 L35.3 5.9", 1: "M25.41 4.95 L27.63 13.71", 2: [37.4, 6.2], 4: [24.8, 6.2] },
};
