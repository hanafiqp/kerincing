import { solid, gloss } from "./kit.js";
const C = { base: "#9AA8BA", shade: "#74839A", light: "#E6ECF3", horn: "#FFF1D6", hornShade: "#E3CFA8", hoof: "#5A6475" };
// Goat, side view facing right: a boxy body, a short tail flicked up, one thick horn sweeping back
// over the neck, a long face and a pointed beard. The goat rears up on its hind legs and bleats.
const BODY = "M6 26.5 C6 23 8 21.5 11 21.5 H24.5 C27 21.5 28.5 19 29.3 16 C30.2 12 32 9 35.5 9 C38.5 9 40 10.5 41 13 L43.7 18.5 C44.7 20.6 43.7 22.5 41.5 22.5 H38 C36.5 22.5 35.6 23.5 35 25 C33.8 29.8 33 33.8 29 35 H11 C8 35 6 33 6 30 Z";
const TAIL = "M12.5 22.5 L9 24.5 L4.6 16.2 Q3.8 14.2 5.8 15 Z";
const HORN = "M37 10 C34.5 2.8 24 1.5 18.8 10.8 C23.6 8.2 28.6 8.8 30.4 14 Z";
const EAR = "M33.5 15 C31 13.8 27.8 14.8 26 17.8 C28.8 19.4 32 19 34 17.4 Z";
const BEARD = "M36.4 21.5 C36.4 25.5 37.4 29 39.4 31.8 C41.2 29 42 25.5 42 21.5 Z";
const LEGS = "M9.5 32 H15 V42 A1.5 1.5 0 0 1 13.5 43.5 H11 A1.5 1.5 0 0 1 9.5 42 Z M25 32 H30.5 V42 A1.5 1.5 0 0 1 29 43.5 H26.5 A1.5 1.5 0 0 1 25 42 Z";
export default {
  name: "goat", label: "Goat", group: "Pets & farm", story: "Goat rears up on its hind legs, bleats", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="goat">
    <path d="${LEGS}" fill="${C.shade}"/>
    <path class="dt" d="M9.5 40.5 H15 V42 A1.5 1.5 0 0 1 13.5 43.5 H11 A1.5 1.5 0 0 1 9.5 42 Z M25 40.5 H30.5 V42 A1.5 1.5 0 0 1 29 43.5 H26.5 A1.5 1.5 0 0 1 25 42 Z" fill="${C.hoof}"/>
    <path d="${TAIL}" fill="${C.shade}"/>
    <path d="${BEARD}" fill="${C.light}"/>
    ${solid(BODY, C, 1.2)}
    ${solid(HORN, { base: C.horn, shade: C.hornShade }, 0.8)}
    <path d="${EAR}" fill="${C.shade}"/>
    <circle cx="37.5" cy="14.8" r="1.7" fill="#2A1E1A"/>
    ${gloss(11, 24, 9)}</g>
</svg>`,
  glyph: `
  <g data-part="goat"><path d="${LEGS}"/><path d="${TAIL}"/>
    <path d="${BEARD}"/><path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <path class="gap" d="${HORN}"/><path d="${HORN}"/>
    <circle class="ko" cx="37.5" cy="15" r="1.8"/></g>`,
  line: `
  <g data-part="goat"><path class="s" d="${LEGS}"/><path class="s" d="${TAIL}"/>
    <path class="s" d="${BEARD}"/><path class="s" d="${BODY}"/>
    <path class="s lt" d="${HORN}"/>
    <circle class="dot" cx="37.5" cy="15.5" r="1.2"/></g>`,
  parts: { goat: null },
  face: { part: "goat", x: 37, y: 15.5, s: 0.6 },
  motion: [
    { verb: "open", sfx: "bleat", part: "goat", hinge: [12, 43.5], angle: -15, hold: 160, material: "soft" },
  ],
  pen: { 3: [18.8, 7.4] },
};
