import { solid, gloss } from "./kit.js";
const C = { base: "#F2A65A", shade: "#CC7F35", light: "#FFE3C4", ear: "#B8682E" };
// Sitting dog, side view facing right: a round head with a long snout and a floppy ear, a wagging tail at the back.
const HEAD = "M21 16 A8 8 0 0 1 35.5 11.5 L40 14 C42.5 14.5 43.5 16 43.5 18 C43.5 21 41.5 22.5 38.5 22.5 H35 A8 8 0 0 1 21 16 Z";
const BODY = "M8 41 C7 34 10 28 17 27 L26 24.5 C30 24 32 27 32 31 V41.5 A2 2 0 0 1 30 43.5 H10 A2 2 0 0 1 8 41.5 Z";
const EAR = "M24 9.5 C20 9 17.5 12 17.8 17.5 C18 21 20.5 22.5 22.5 20.5 C24 18 25.5 14 26.5 10.5 Z";
const TAIL = "M10.5 35 C6 33.5 3.8 29 4 24.2 C4.1 22 7.2 22 7.3 24.2 C7.4 27.5 8.8 30 11.5 31.2 Z";
export default {
  name: "dog", label: "Dog", group: "Animals", story: "Tail wags, head bobs, woof woof", color: C.base, accent: C.ear,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tail">${solid(TAIL, C, 1)}</g>
  ${solid(BODY, C, 1.4)}
  <path class="dt" d="M12.5 43.5 C11.5 38 14 33.5 19.5 33" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/>
  <rect class="dt" x="26" y="33" width="1.8" height="10" rx=".9" fill="${C.shade}"/>
  <g data-part="head">${solid(HEAD, C, 1.2)}
    <path d="${EAR}" fill="${C.ear}"/>
    <circle cx="31" cy="14.5" r="1.7" fill="#3B2A2A"/>
    <circle cx="41.8" cy="16.6" r="1.9" fill="#3B2A2A"/>
    <path class="dt" d="M36 21 Q38.5 22 41 21" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    ${gloss(26, 10.5, 5)}</g>
</svg>`,
  glyph: `
  <g data-part="tail"><path d="${TAIL}"/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <g data-part="head"><path class="gap" d="${HEAD}"/><path d="${HEAD}"/>
    <path class="gap" d="${EAR}"/><path d="${EAR}"/>
    <circle class="ko" cx="31" cy="14.5" r="1.8"/></g>`,
  line: `
  <g data-part="tail"><path class="s" d="${TAIL}"/></g>
  <path class="s" d="${BODY}"/><path class="dt" d="M12.5 43 C11.5 38 14 33.5 19.5 33"/>
  <g data-part="head"><path class="s" d="${HEAD}"/><path class="s ac" d="${EAR}"/>
    <circle class="dot" cx="31" cy="14.5" r="1.2"/><circle class="dot" cx="41.8" cy="16.6" r="1.4"/></g>`,
  parts: { tail: null, head: null },
  face: { part: "head", x: 31, y: 14.5, s: 0.8 },
  motion: [
    { verb: "ring", part: "tail", pivot: [10, 33], style: "swing", amp: 24, cycles: 4, tone: "none", sfx: "none" },
    { verb: "ring", sfx: "woof", part: "head", pivot: [28, 24], style: "swing", amp: 6, cycles: 1 },
  ],
  pen: { 0: "M10.4 32.98 L9.18 32.05 Q8.24 31.33 7.54 30.38 Q6.84 29.43 6.42 28.35 Q6 27.26 5.86 26.11 L5.57 23.86", 1: [39.8, 6.2], 3: [15.8, 6.2], 4: "M23.05 10.55 L21.56 14.88 Q20.99 16.54 21.13 18.29 L21.27 20.04" },
};
