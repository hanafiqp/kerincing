import { solid, gloss } from "./kit.js";
const C = { base: "#FF8A3D", shade: "#D9661C", light: "#FFE3CC" };
const STEEL = { base: "#B4C3D8", shade: "#8798B0" };
const WOOD = { base: "#F2C27A", shade: "#C9944A" };
// Claw hammer seen side on: handle level, head upright (claw up), its face resting on a nail in a board.
// The hand holds the handle end; the head lifts and strikes back down onto the nail.
const HEAD = "M5 24 A2 2 0 0 0 7 26 H16 A2 2 0 0 0 18 24 V16.5 C18 13.8 19.5 11.4 22.5 10 L21.4 7 C15 7 9.2 9 6.3 13 C5.4 14.3 5 15.2 5 16.5 Z";
const HANDLE = "M18 13 H40.2 A3.8 3.8 0 0 1 44 16.8 A3.8 3.8 0 0 1 40.2 20.6 H18 A3 3 0 0 1 15 17.6 V16 A3 3 0 0 1 18 13 Z";
const NAIL = "M6 25 H17 V30 H14.2 V39 H8.8 V30 H6 Z"; // its top edge is behind the hammer face
const BOARD = "M4 36 H28 V41 A2.5 2.5 0 0 1 25.5 43.5 H6.5 A2.5 2.5 0 0 1 4 41 Z";
export default {
  name: "hammer", label: "Hammer", group: "Tools", story: "Hammer lifts and strikes the nail", color: C.base, accent: STEEL.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="nail" d="${NAIL}" fill="${STEEL.shade}"/>
  ${solid(BOARD, WOOD, 1.2)}
  <rect class="dt" x="8" y="39.4" width="15" height="1.4" rx=".7" fill="${WOOD.shade}"/>
  <g data-part="hammer">${solid(HANDLE, C, 1.2)}${gloss(24, 14.6, 12)}
    <rect class="dt" x="37" y="13" width="2.4" height="7.6" fill="${C.shade}"/>
    ${solid(HEAD, STEEL, 1)}</g>
</svg>`,
  glyph: `
  <path data-part="nail" d="${NAIL}"/>
  <path class="gap" d="${BOARD}"/><path d="${BOARD}"/>
  <g data-part="hammer"><path d="${HANDLE}"/><rect class="ko dt" x="36.5" y="13" width="2" height="7.6"/>
    <path class="gap" d="${HEAD}"/><path d="${HEAD}"/></g>`,
  line: `
  <path data-part="nail" class="s lt" d="${NAIL}"/>
  <path class="s" d="${BOARD}"/>
  <g data-part="hammer"><path class="s" d="${HANDLE}"/>
    <path class="s ac" d="${HEAD}"/></g>`,
  parts: { nail: null, hammer: null },
  motion: [
    // open: up by 240 ms, holds 60, comes down and lands at 240 + 60 + 120 = 420 ms -> the clink lands there.
    { verb: "open", part: "hammer", hinge: [41, 16.8], angle: 20, hold: 60, sfx: "clink", sfxAt: 420 },
    // The nail is driven in with the face on it (press bottoms out 70 ms after its delay: 420 ms).
    { verb: "press", part: "nail", depth: 1.4, hold: 120, delay: 350, sfx: "none" },
  ],
  pen: { 0: "M11.5 27.5 L11.5 37.8 M7.19 27.5 L15.81 27.5", 1: "M5.3 39.75 L26.7 39.75", 2: "M42.7 16.8 L16.3 16.8", 3: [36.2, 6.2] },
};
