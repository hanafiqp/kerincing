import { solid, gloss } from "./kit.js";
const C = { base: "#FFC24D", shade: "#E09A1A", light: "#FFF0C7", spot: "#D9822B" };
// Giraffe, side view facing right: a short body on long legs, a tall neck leaning forward, a small head with a horn knob.
const BODY = "M6.5 27 C6.5 24 8.5 22.5 12 22.5 H25.5 C29 22.5 31.5 24.5 31.5 28 V30.5 C31.5 33 29.5 34.5 27 34.5 H11 C8.5 34.5 6.5 32.5 6.5 30 Z";
const LEGS = "M8.5 32 H13 V41.5 A2 2 0 0 1 11 43.5 H10.5 A2 2 0 0 1 8.5 41.5 Z M25 32 H29.5 V41.5 A2 2 0 0 1 27.5 43.5 H27 A2 2 0 0 1 25 41.5 Z";
const NECK = "M22.5 27 L30 11 L37.5 12.5 L31.5 28 Z";
const HEAD = "M30.5 11 C30.5 7.5 33.5 5.5 37 5.8 L41.5 7 C43.8 7.7 44.3 10 43.8 12 C43.3 14 41.5 14.8 39.5 14.6 L34.5 14.2 C32 14 30.5 12.8 30.5 11 Z";
const HORN = "M33.2 6.6 V5.4 A1.6 1.6 0 0 1 36.4 5.4 V6.2 Z";
export default {
  name: "giraffe", label: "Giraffe", group: "Animals", story: "Long neck sways down and back", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="dt" d="M15 32 H18.5 V43 H15 Z M20.5 32 H24 V43 H20.5 Z" fill="${C.shade}"/>
  <path d="${LEGS}" fill="${C.base}"/>
  <path class="dt" d="M7.5 26 L4.5 33" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/>
  ${solid(BODY, C, 1.2)}
  <path class="dt" d="M11 26 h4.5 v3.5 h-4.5 Z M18 27.5 h4 v3.5 h-4 Z M24 25.5 h3.5 v3.5 h-3.5 Z" fill="${C.spot}"/>
  <g data-part="neck">${solid(NECK, C, 0)}
    <path class="dt" d="M28 22 l2 -3.5 l2.5 .6 l-1.5 3.6 Z M31 15.5 l1.5 -2.5 l2.2 .4 l-1.2 2.8 Z" fill="${C.spot}"/>
    <path d="${HORN}" fill="${C.spot}"/>
    ${solid(HEAD, C, 1)}
    <path class="dt" d="M31.5 10 L27.6 8.3 Q27 9.7 28.2 10.5 L31 11.3 Z" fill="${C.shade}"/>
    <circle cx="37.5" cy="9.5" r="1.5" fill="#3B2A24"/></g>
  ${gloss(11, 25, 5)}
</svg>`,
  glyph: `
  <path d="${LEGS}"/><path d="${BODY}"/>
  <g data-part="neck"><path d="${NECK}"/><path d="${HORN}"/>
    <path class="gap" d="${HEAD}"/><path d="${HEAD}"/><circle class="ko" cx="37.5" cy="9.5" r="1.5"/></g>`,
  line: `
  <path class="s" d="${LEGS}"/>
  <g data-part="neck"><path class="s" d="${NECK}"/><path class="s ac" d="${HORN}"/>
    <path class="s" d="${HEAD}"/><circle class="dot" cx="37.5" cy="9.5" r="1.1"/></g>
  <path class="s" d="${BODY}"/>`,
  accent: C.spot,
  parts: { neck: null },
  face: { part: "neck", x: 37.5, y: 9.8, s: 0.55 },
  motion: [{ verb: "ring", sfx: "swoosh", part: "neck", pivot: [27, 28], style: "swing", amp: 7, cycles: 2 }],
  pen: { 0: "M10.75 33.3 L10.75 42.2 M27.25 33.3 L27.25 42.2", 5: [6.8, 6.2] },
};
