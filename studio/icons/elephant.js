import { solid, gloss } from "./kit.js";
const C = { base: "#7FA8E0", shade: "#5A82C2", light: "#E6EFFF" };
// Elephant, side view facing right: a big body on two pairs of legs, a domed head, a large ear and a long trunk.
const BODY = "M5 32 V24 C5 18 10 15 17 15 H27 C29 11.5 32 10.5 35 10.5 C40 10.5 43 14 43 19 C43 22 42.5 24 42 25.5 L37 26 C35 28 34 31 34 34 V40 A2 2 0 0 1 32 42 H29 A2 2 0 0 1 27 40 V36 H15 V40 A2 2 0 0 1 13 42 H10 A2 2 0 0 1 8 40 V35 C6 34.5 5 33.5 5 32 Z";
const TRUNK = "M37 22 H42.5 C42.8 28 42.8 33 43 36.5 C43.3 39.5 41 41.2 39.3 39.6 C38 36 37 30 37 22 Z";
const EAR = "M24 15.5 C19 15 16.5 19 17 24 C17.5 29 22 31.5 28 29.5 C30 25 29 18 24 15.5 Z";
export default {
  name: "elephant", label: "Elephant", group: "Animals", story: "Ear flaps, trunk swings up high", color: C.base,
  body: "creature", size: 3.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path class="dt" d="M5.5 26 C3.5 28 3.5 31 4.5 33" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/>
  ${solid(BODY, C, 1.4)}
  <rect class="dt" x="16.5" y="35.5" width="3" height="6" rx="1.5" fill="${C.shade}"/><rect class="dt" x="23" y="35.5" width="3" height="6" rx="1.5" fill="${C.shade}"/>
  <g data-part="ear"><path d="${EAR}" fill="${C.shade}"/></g>
  <circle cx="35.5" cy="17.5" r="1.7" fill="#24304A"/>
  <path class="dt" d="M36 27.5 C37 30.5 39.5 31.5 41.5 30.5 L41 28.5 C39.5 29 37.8 28.5 37 27 Z" fill="${C.light}"/>
  <g data-part="trunk">${solid(TRUNK, C, 0.8)}
    <path class="dt" d="M38.5 31 H42 M39 34.5 H42.3" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/></g>
  ${gloss(10, 19, 6)}
</svg>`,
  glyph: `
  <path d="${BODY}"/>
  <g data-part="ear"><path class="gap" d="${EAR}"/><path d="${EAR}"/></g>
  <circle class="ko" cx="35.5" cy="17.5" r="1.7"/>
  <g data-part="trunk"><path class="gap" d="${TRUNK}"/><path d="${TRUNK}"/></g>`,
  line: `
  <path class="s" d="${BODY}"/>
  <g data-part="ear"><path class="s" d="${EAR}"/></g>
  <circle class="dot" cx="35.5" cy="17.5" r="1.2"/>
  <g data-part="trunk"><path class="s" d="${TRUNK}"/></g>`,
  parts: { ear: null, trunk: null },
  face: { x: 35.5, y: 18, s: 0.6 },
  motion: [
    { verb: "ring", part: "ear", pivot: [27, 17], style: "swing", amp: 10, cycles: 2, tone: "none", sfx: "none" },
    { verb: "open", sfx: "trumpet", part: "trunk", hinge: [39.5, 23], mode: "fold", fold: -0.6, hold: 380, material: "soft", delay: 120 },
  ],
  pen: { 0: [50, 7.4], 3: "M39.75 23.12 L40.83 38.91" },
};
