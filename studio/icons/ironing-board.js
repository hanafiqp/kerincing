import { solid, gloss } from "./kit.js";
const C = { base: "#20C997", shade: "#139C74", light: "#D3F9EC", iron: "#FF6B8A", ironShade: "#D9466A", sole: "#DDE2EA", steam: "#B9C3D0" };
// Side view: a board with a rounded nose on crossed legs, and an iron on it.
// The iron glides along the board, puffing steam.
const BOARD = "M11 19 H41.5 A3 3 0 0 1 44.5 22 V22 A3 3 0 0 1 41.5 25 H11 C6 25 3.5 24 3.5 22 C3.5 20 6 19 11 19 Z";
const LEG_A = "M16.8 24.6 L20.2 21.4 L38.7 41.4 L35.3 44.6 Z";
const LEG_B = "M33.3 21.4 L36.7 24.6 L18.2 44.6 L14.8 41.4 Z";
const IRON = "M20 19 H37 A1 1 0 0 0 38 18 V15.5 A4.5 4.5 0 0 0 33.5 11 H27 C23.5 11 21 13.5 20 19 Z";
const STEAM = "M21 9 C19.6 7.6 22.4 6.4 21 4.5 M25 8.5 C23.6 7.1 26.4 5.9 25 4";
export default {
  name: "ironing-board", label: "Ironing board", group: "Hotel room", story: "Iron glides along, puffing steam", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(LEG_B, C, 1)}${solid(LEG_A, C, 1)}
  ${solid(BOARD, C, 1.4)}
  <rect class="dt" x="12" y="21" width="28" height="1.4" rx=".7" fill="${C.light}" opacity=".6"/>
  <g data-part="iron">
    <path d="M29 11 V8.5 A2 2 0 0 1 31 6.5 H35 A2 2 0 0 1 37 8.5 V12.5 H34.8 V8.7 H31.2 V11 Z" fill="${C.ironShade}"/>
    <path d="${IRON}" fill="${C.iron}"/>
    <rect x="20.5" y="17" width="17.5" height="2" rx=".8" fill="${C.sole}"/>
    <g data-part="steam" opacity="0"><path d="${STEAM}" fill="none" stroke="${C.steam}" stroke-width="2" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  <path d="${LEG_B}"/><path class="gap" d="${LEG_A}"/><path d="${LEG_A}"/>
  <path class="gap" d="${BOARD}"/><path d="${BOARD}"/>
  <g data-part="iron"><path d="M29 11 V8.5 A2 2 0 0 1 31 6.5 H35 A2 2 0 0 1 37 8.5 V12.5 H34.8 V8.7 H31.2 V11 Z"/>
    <path class="gap" d="${IRON}"/><path d="${IRON}"/>
    <g data-part="steam" opacity="0"><path d="M20.2 9.4 C18.4 7.4 21.6 6.2 20.2 4.2 L21.8 3.6 C23.6 6.2 20.2 7.4 21.8 8.8 Z M24.2 8.9 C22.4 6.9 25.6 5.7 24.2 3.7 L25.8 3.1 C27.6 5.7 24.2 6.9 25.8 8.3 Z"/></g></g>`,
  line: `
  <path class="s" d="${LEG_B}"/><path class="s" d="${LEG_A}"/>
  <path class="s" d="${BOARD}"/>
  <g data-part="iron"><path d="M30 11 V9 A2 2 0 0 1 32 7 H34 A2 2 0 0 1 36 9 V12"/>
    <path class="s lt" d="${IRON}"/>
    <g data-part="steam" opacity="0"><path d="${STEAM}"/></g></g>`,
  parts: { iron: null, steam: "iron" },
  motion: [
    { verb: "slide", part: "iron", by: [-9, 0], hold: 260, material: "whoosh", sfx: "sizzle" },
    { verb: "light", glow: "steam", delay: 120, hold: 380, tone: "none" },
  ],
  pen: { 0: "M34.13 23.94 L17.37 42.06", 1: "M19.37 23.94 L36.13 42.06", 2: "M43.2 22.01 L4.8 21.75", 4: [36.8, 6.2] },
};
