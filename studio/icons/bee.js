import { solid, gloss } from "./kit.js";
const C = { base: "#FFC22E", shade: "#E09A00", light: "#FFF0C2", dark: "#4A3B52", wing: "#EAF6FF" };
// Honey bee, side view facing right: a striped oval body ending in a sting, a round head, two clear wings on top.
const BODY = "M10.5 26 L4.8 28 L10.5 30 C11.5 35 16.5 37.5 23 37.5 C30 37.5 36 33.5 36 28 C36 22.5 30 18.5 23 18.5 C16.5 18.5 11.5 21 10.5 26 Z";
const S1 = "M17 19.6 Q19 18.8 21 18.6 V37.4 Q19 37.2 17 36.4 Z";
const S2 = "M25 18.6 Q27 18.8 29 19.6 V36.4 Q27 37.2 25 37.4 Z";
const HEAD = "M31.2 26 A6.3 6.3 0 1 1 43.8 26 A6.3 6.3 0 1 1 31.2 26 Z";
const W1 = "M20 20 C13 15 11 8 15 6 C19 4.5 24 11 23.5 19.5 Z";
const W2 = "M26.5 19.5 C27.5 11 32 5.5 35.5 7.5 C39 9.5 35 16 29 21 Z";
export default {
  name: "bee", label: "Bee", group: "Animals", story: "Wings buzz, the bee hovers", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bee">
    <g data-part="wings"><path d="${W1}" fill="${C.wing}"/><path d="${W2}" fill="${C.wing}"/>
      <path class="dt" d="M16.5 9 C18.5 11 20.5 14 21.5 18 M33.5 9.5 C32 12 30.5 15 28.5 19" fill="none" stroke="#C9E4F5" stroke-width="1.6" stroke-linecap="round"/></g>
    ${solid(BODY, C, 1.4)}
    <path d="${S1}" fill="${C.dark}"/><path d="${S2}" fill="${C.dark}"/>
    <path class="dt" d="M38 20.5 C38.5 17 40 15 42.5 14.5" fill="none" stroke="${C.dark}" stroke-width="1.8" stroke-linecap="round"/>
    ${solid(HEAD, C, 1.2)}
    <circle cx="39.5" cy="24.5" r="1.6" fill="${C.dark}"/>
    <path class="dt" d="M38.5 28.8 Q40.3 30 42 28.6" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    ${gloss(12, 23.5, 3)}</g>
</svg>`,
  glyph: `
  <g data-part="bee">
    <g data-part="wings"><path d="${W1}"/><path d="${W2}"/></g>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <path class="ko" d="${S1}"/><path class="ko" d="${S2}"/>
    <path class="gap" d="${HEAD}"/><path d="${HEAD}"/><circle class="ko" cx="39.5" cy="24.5" r="1.6"/></g>`,
  line: `
  <g data-part="bee">
    <g data-part="wings"><path class="s lt" d="${W1}"/><path class="s lt" d="${W2}"/></g>
    <path class="s" d="${BODY}"/><path d="M19 19 V37 M27 19 V37"/>
    <path class="s" d="${HEAD}"/><circle class="dot" cx="39.5" cy="24.5" r="1.1"/></g>`,
  parts: { bee: null, wings: "bee" },
  face: { part: "bee", x: 38.5, y: 25.5, s: 0.6 },
  motion: [
    { verb: "ring", sfx: "buzz", part: "wings", pivot: [25, 20], style: "rattle", amp: 16 },
    { verb: "ring", part: "bee", pivot: [24, 28], style: "swing", amp: 5, cycles: 2, tone: "none", sfx: "none" },
  ],
  pen: { 0: [23, 5.6], 4: [21.2, 5.6] },
};
