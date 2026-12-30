import { solid, gloss } from "./kit.js";
const C = { base: "#3FA4F0", shade: "#2580CC", light: "#D9EFFF", water: "#8FD8FF" };
// Whale, side view facing right: a big round body with a pale belly, the tail flukes raised behind, a water spout over the head.
const BODY = "M10 30 C12 22 20 18.5 29 18.5 C37 18.5 43 23 43 30 C43 36 38 39.5 30 39.5 H19 C13.5 39.5 9.5 36 10 30 Z";
const TAIL = "M13 33 C9 31 7.5 27 8 22 L4.5 18 Q4 16.3 5.7 16.6 L10 18.3 L13.4 14.6 Q14.8 13.8 14.8 15.6 L12.3 21 C11.8 24.5 13 27.5 16 30 Z";
const BELLY = "M18 35.5 C25 38 35 37.5 42 33 C40.5 37.5 36 39.5 30 39.5 H19 C17.5 39.5 17.5 37 18 35.5 Z";
const SPOUT = "M32.5 17 C32.5 13.5 31.5 11.5 28.5 10.5 C31.5 10.8 33.2 9 34 5.5 C34.8 9 36.5 10.8 39.5 10.5 C36.5 11.5 35.5 13.5 35.5 17 Z";
export default {
  name: "whale", label: "Whale", group: "Animals", story: "Tail flicks, spout shoots up", color: C.base, accent: C.water,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="spout"><path d="${SPOUT}" fill="${C.water}"/>
    <circle class="dt" cx="27" cy="13.5" r="1.1" fill="${C.water}"/><circle class="dt" cx="41" cy="13.5" r="1.1" fill="${C.water}"/></g>
  <g data-part="tail">${solid(TAIL, C, 1)}</g>
  ${solid(BODY, C, 1.4)}
  <path d="${BELLY}" fill="${C.light}"/>
  <path class="dt" d="M24 32.5 C26 35.5 29 36.5 31 35.5 C29 34 27 32.5 24 32.5 Z" fill="${C.shade}"/>
  <circle cx="35.5" cy="28" r="1.7" fill="#1F2A4A"/>
  <path class="dt" d="M38 32 Q40 33 41.5 31.8" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
  ${gloss(20, 22, 6)}
</svg>`,
  glyph: `
  <g data-part="spout"><path d="${SPOUT}"/></g>
  <g data-part="tail"><path d="${TAIL}"/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <path class="ko" d="M19 36 C26 38.4 35 38 41 34.2 C38 37.5 34.5 38.5 30 38.5 H20 Z"/>
  <circle class="ko" cx="35.5" cy="28" r="1.7"/>`,
  line: `
  <g data-part="spout"><path class="s ac" d="${SPOUT}"/></g>
  <g data-part="tail"><path class="s" d="${TAIL}"/></g>
  <path class="s" d="${BODY}"/><path d="M19 35.5 C26 38 35 37.5 41.5 33.5"/>
  <circle class="dot" cx="35.5" cy="28" r="1.2"/>`,
  parts: { spout: null, tail: null },
  face: { x: 34, y: 28, s: 0.8 },
  motion: [
    { verb: "ring", part: "tail", pivot: [13, 31], style: "swing", amp: 12, cycles: 2, tone: "none", sfx: "none" },
    { verb: "pop", sfx: "water", part: "spout", scale: 1.35, origin: "50% 100%", delay: 150 },
  ],
  pen: { 2: [35.6, 6.4] },
};
