import { solid, gloss } from "./kit.js";
const C = { base: "#FFC24D", shade: "#E09A1A", light: "#FFF0C7", spot: "#D9822B" };
// Giraffe, side view facing right: a short body on long legs, a tall neck leaning forward, a small head with a horn knob.
const BODY = "M7 27 C7 24.5 9 23.5 12 23.5 H26 C29 23.5 31 25 31 28 V31 C31 33 29.5 34 27.5 34 H10.5 C8.5 34 7 32.5 7 30.5 Z";
const LEGS = "M9 32 H12.5 V42 A1.5 1.5 0 0 1 11 43.5 H10.5 A1.5 1.5 0 0 1 9 42 Z M25.5 32 H29 V42 A1.5 1.5 0 0 1 27.5 43.5 H27 A1.5 1.5 0 0 1 25.5 42 Z";
const NECK = "M24 26.5 L32 11.5 L37 12.5 L31 27.5 Z";
const HEAD = "M31.5 11 C31.5 8 34 6.5 37 6.8 L41.5 8 C43.5 8.6 44 10.5 43.5 12 C43 13.6 41.5 14.2 39.5 14 L35 13.6 C33 13.4 31.5 12.5 31.5 11 Z";
const HORN = "M33.6 7.4 V5.4 A1.6 1.6 0 0 1 36.8 5.4 V7 Z";
export default {
  name: "giraffe", label: "Giraffe", group: "Animals", story: "Long neck sways down and back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="dt" d="M14.5 32 H17.5 V43 H14.5 Z M21 32 H24 V43 H21 Z" fill="${C.shade}"/>
  <path d="${LEGS}" fill="${C.base}"/>
  <path class="dt" d="M7.5 26 L4.5 33" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/>
  ${solid(BODY, C, 1.2)}
  <path class="dt" d="M11 26 h4.5 v3.5 h-4.5 Z M18 27.5 h4 v3.5 h-4 Z M24 25.5 h3.5 v3.5 h-3.5 Z" fill="${C.spot}"/>
  <g data-part="neck">${solid(NECK, C, 0)}
    <path class="dt" d="M28 22 l2 -3.5 l2.5 .6 l-1.5 3.6 Z M31 15.5 l1.5 -2.5 l2.2 .4 l-1.2 2.8 Z" fill="${C.spot}"/>
    <path d="${HORN}" fill="${C.spot}"/>
    ${solid(HEAD, C, 1)}
    <path class="dt" d="M32.5 10.5 L28.6 8.8 Q28 10.2 29.2 11 L32 11.8 Z" fill="${C.shade}"/>
    <circle cx="37.5" cy="9.8" r="1.5" fill="#3B2A24"/></g>
  ${gloss(11, 25, 5)}
</svg>`,
  glyph: `
  <path d="${LEGS}"/><path d="${BODY}"/>
  <g data-part="neck"><path d="${NECK}"/><path d="${HORN}"/>
    <path class="gap" d="${HEAD}"/><path d="${HEAD}"/><circle class="ko" cx="37.5" cy="9.8" r="1.5"/></g>`,
  line: `
  <path class="s" d="${LEGS}"/><path class="s" d="${BODY}"/>
  <g data-part="neck"><path class="s" d="${NECK}"/><path class="s ac" d="${HORN}"/>
    <path class="s" d="${HEAD}"/><circle class="dot" cx="37.5" cy="9.8" r="1.1"/></g>`,
  accent: C.spot,
  parts: { neck: null },
  face: { part: "neck", x: 37.5, y: 10.2, s: 0.55 },
  motion: [{ verb: "ring", sfx: "swoosh", part: "neck", pivot: [27.5, 27], style: "swing", amp: 7, cycles: 2 }],
};
