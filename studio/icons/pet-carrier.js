import { solid, gloss } from "./kit.js";
const C = { base: "#F06A9A", shade: "#C94877", light: "#FFDCE8", door: "#FFF1F5", doorShade: "#E7C3D0", cat: "#FF9F43", catShade: "#D97B22", inside: "#8E3558" };
// Pet carrier seen from the front: a plastic box with a carry handle on top and a barred door,
// a kitten looking out through the bars. The door swings open on its left hinge and the kitten pops up: meow.
const BODY = "M4 21 C4 16 7 13.5 11 13.5 H37 C41 13.5 44 16 44 21 V39.5 A4 4 0 0 1 40 43.5 H8 A4 4 0 0 1 4 39.5 Z";
const HANDLE = "M13 15 V9.5 A5.5 5.5 0 0 1 18.5 4 H29.5 A5.5 5.5 0 0 1 35 9.5 V15 H30 V10.5 A1.5 1.5 0 0 0 28.5 9 H19.5 A1.5 1.5 0 0 0 18 10.5 V15 Z";
const OPENING = "M10.5 22 A3 3 0 0 1 13.5 19 H34.5 A3 3 0 0 1 37.5 22 V35 A3 3 0 0 1 34.5 38 H13.5 A3 3 0 0 1 10.5 35 Z";
const CAT = "M17 38 V29 L16.8 22.9 Q16.8 21.3 18.2 22.1 L21.8 24.5 Q24 24 26.2 24.5 L29.8 22.1 Q31.2 21.3 31.2 22.9 L31 29 V38 Z";
const GRILLE = "M14 19.5 V37.5 M34 19.5 V37.5 M11 34.4 H37";
const GRILLE_G = "M13 18.5 H15 V38.5 H13 Z M33 18.5 H35 V38.5 H33 Z M10 33.8 H38 V35.6 H10 Z";
export default {
  name: "pet-carrier", label: "Pet carrier", group: "Pets & farm", story: "Grille door swings open, kitten pops up: meow", color: C.base, accent: C.cat,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(HANDLE, C, 1)}
  ${solid(BODY, C, 1.6)}
  <path d="${OPENING}" fill="${C.inside}"/>
  <g data-part="cat"><path d="${CAT}" fill="${C.cat}"/>
    <circle cx="20.8" cy="29.3" r="1.7" fill="#3B2A24"/><circle cx="27.2" cy="29.3" r="1.7" fill="#3B2A24"/>
    <path class="dt" d="M23 31.6 H25 L24 32.8 Z" fill="#E0507F"/></g>
  <g data-part="door"><path d="${OPENING}" fill="none" stroke="${C.door}" stroke-width="2.4"/>
    <path d="${GRILLE}" fill="none" stroke="${C.door}" stroke-width="2"/></g>
  ${gloss(11, 15.8, 8)}
</svg>`,
  glyph: `
  <path d="${HANDLE}"/>
  <path d="${BODY}"/><path class="ko" d="${OPENING}"/>
  <g data-part="cat"><path d="${CAT}"/><circle class="ko" cx="20.8" cy="29.3" r="1.8"/><circle class="ko" cx="27.2" cy="29.3" r="1.8"/></g>
  <g data-part="door"><path class="gap" d="M16.8 33.8 H31.2 V35.6 H16.8 Z"/><path d="${GRILLE_G}"/></g>`,
  line: `
  <path class="s" d="${HANDLE}"/>
  <path class="s" d="${BODY}"/><path class="s lt" d="${OPENING}"/>
  <g data-part="cat"><path class="s ac" d="${CAT}"/><circle class="dot" cx="20.8" cy="29.3" r="1.1"/><circle class="dot" cx="27.2" cy="29.3" r="1.1"/></g>
  <g data-part="door"><path d="${OPENING}"/><path d="M14 21 V36 M34 21 V36"/></g>`,
  parts: { cat: null, door: null },
  face: { part: "cat", x: 24, y: 29.3, s: 0.9 },
  motion: [
    { verb: "open", part: "door", hinge: [10.5, 29], mode: "fold", axis: "x", fold: 0.12, hold: 1000, material: "hard" },
    { verb: "pop", sfx: "meow", part: "cat", scale: 1.12, origin: "50% 100%", delay: 260, tone: "none" },
  ],
  pen: { 0: "M15.5 13.7 L15.5 10.61 Q15.5 9.52 15.99 8.55 Q16.47 7.58 17.43 7.07 L17.48 7.04 Q18.49 6.5 19.64 6.5 L28.39 6.5 Q29.48 6.5 30.45 6.99 Q31.42 7.47 31.93 8.43 L31.96 8.48 Q32.5 9.49 32.5 10.64 L32.5 13.7", 1: [47.6, 7.4] },
};
