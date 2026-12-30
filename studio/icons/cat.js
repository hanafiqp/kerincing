import { solid, gloss } from "./kit.js";
const C = { base: "#FF9F43", shade: "#E07B1F", light: "#FFE3C7", pink: "#FF8FA3" };
// Sitting cat seen from the front: a round head with two pointed ears, a pear body, a tail curling up on the right.
const HEAD = "M15 14 L15.6 5.6 Q15.8 4.2 17 5 L22 8.8 Q24 8.4 26 8.8 L31 5 Q32.2 4.2 32.4 5.6 L33 14 A9.5 8.5 0 0 1 24 25.5 A9.5 8.5 0 0 1 15 14 Z";
const BODY = "M15.5 42.5 C13.5 35 14.5 24 24 23 C33.5 24 34.5 35 32.5 42.5 Q32.3 43.5 31 43.5 H17 Q15.7 43.5 15.5 42.5 Z";
const TAIL = "M30 40.5 C37 41 41 37 40.5 30 C40.3 27.5 40 26 39 24.5 C38.3 23.3 39.5 22 40.8 22.8 C43.5 25 44.2 29 44 32 C43.6 39.5 38 44 30 43.5 Z";
const BELLY = "M19 36 A5 6 0 1 1 29 36 A5 6 0 1 1 19 36 Z";
export default {
  name: "cat", label: "Cat", group: "Animals", story: "Tail swishes, head tilts, meow", color: C.base,
  body: "creature", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="tail">${solid(TAIL, C, 1.2)}</g>
  ${solid(BODY, C, 1.4)}
  <path d="${BELLY}" fill="${C.light}"/>
  <rect class="dt" x="18" y="41" width="4.5" height="2.5" rx="1.25" fill="${C.light}"/><rect class="dt" x="25.5" y="41" width="4.5" height="2.5" rx="1.25" fill="${C.light}"/>
  <g data-part="head">${solid(HEAD, C, 1.2)}
    <path class="dt" d="M17 10 L17.3 6.8 L20.2 9 Z M31 10 L30.7 6.8 L27.8 9 Z" fill="${C.pink}"/>
    <circle cx="20.5" cy="17" r="1.7" fill="#3B2A3F"/><circle cx="27.5" cy="17" r="1.7" fill="#3B2A3F"/>
    <path class="dt" d="M22.6 20.2 H25.4 L24 21.8 Z" fill="${C.pink}"/>
    ${gloss(18, 11, 5)}</g>
</svg>`,
  glyph: `
  <g data-part="tail"><path d="${TAIL}"/></g>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <g data-part="head"><path class="gap" d="${HEAD}"/><path d="${HEAD}"/>
    <circle class="ko" cx="20.5" cy="17" r="1.8"/><circle class="ko" cx="27.5" cy="17" r="1.8"/>
    <path class="ko dt" d="M22.4 20 H25.6 L24 22 Z"/></g>`,
  line: `
  <g data-part="tail"><path class="s" d="${TAIL}"/></g>
  <path class="s" d="${BODY}"/><path class="s lt" d="${BELLY}"/>
  <g data-part="head"><path class="s" d="${HEAD}"/>
    <circle class="dot" cx="20.5" cy="17" r="1.2"/><circle class="dot" cx="27.5" cy="17" r="1.2"/></g>`,
  parts: { tail: null, head: null },
  face: { part: "head", x: 24, y: 17, s: 1.4 },
  motion: [
    { verb: "ring", part: "tail", pivot: [31, 42], style: "swing", amp: 14, cycles: 3, tone: "none", sfx: "none" },
    { verb: "ring", sfx: "meow", part: "head", pivot: [24, 25], style: "swing", amp: 8, cycles: 1, delay: 80 },
  ],
  pen: { 0: "M40.17 23.78 L40.93 25.32 Q41.7 26.86 41.98 28.56 Q42.26 30.26 42.16 31.96 L42.16 32.08 Q42.06 33.67 41.56 35.18 L41.49 35.39 Q41.06 36.69 40.26 37.81 Q39.46 38.93 38.36 39.77 Q37.23 40.63 35.93 41.13 Q34.62 41.64 33.23 41.82 L31.13 42.09", 1: [35, 5.6], 3: [30.8, 5.6] },
};
