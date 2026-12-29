import { solid, gloss } from "./kit.js";
const C = { base: "#E8693A", shade: "#B9461E", light: "#FFE1CF", board: "#6B3A22", bow: "#C98A52", hair: "#FFF4E2" };
// Violin standing up, scroll on top, with the bow laid across the strings near the bridge.
// The bow draws along its own line and back while the violin sways and sings.
const BODY = "M19 15 C25 15 29 17.5 29 22 C29 25.5 26 27 26 29.5 C26 31.5 31 33 31 38 C31 43 25.5 45.5 19 45.5 C12.5 45.5 7 43 7 38 C7 33 12 31.5 12 29.5 C12 27 9 25.5 9 22 C9 17.5 13 15 19 15 Z";
const BOARD = `x="16.5" y="8" width="5" height="23" rx="2"`;
const SCROLL = "M19 2.2 A3.6 3.6 0 0 1 19 9.4 A3.6 3.6 0 0 1 19 2.2 Z";
const TAIL = "M17.4 38 H20.6 L21.3 43 A1 1 0 0 1 20.3 44 H17.7 A1 1 0 0 1 16.7 43 Z";
// Bow: from the frog (lower left) up to the tip (upper right), crossing the strings at about (20, 33).
const BOW_A = [5, 40.6], BOW_B = [44, 27];
const FROG = "M5.3 38.3 L9.2 36.9 L10.3 39.9 L6.4 41.3 Z";
export default {
  name: "violin", label: "Violin", group: "Music", story: "Bow draws across, the violin sings", color: C.base, accent: C.board,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="violin">
    ${solid(BODY, C, 1.4)}
    <path class="dt" d="M13.2 31.5 C14.2 33 14.2 35.5 13.2 37 M24.8 31.5 C23.8 33 23.8 35.5 24.8 37" fill="none" stroke="${C.board}" stroke-width="1.2" stroke-linecap="round"/>
    <path d="${TAIL}" fill="${C.board}"/>
    <rect ${BOARD} fill="${C.board}"/>
    <path d="${SCROLL}" fill="${C.shade}"/><circle cx="19" cy="5.8" r="1.3" fill="${C.board}"/>
    <path class="dt" d="M18.2 9 V40 M19.8 9 V40" stroke="${C.hair}" stroke-width=".6" opacity=".8"/>
    ${gloss(12.5, 17.6, 6)}</g>
  <g data-part="bow">
    <path d="M${BOW_A} L${BOW_B}" stroke="${C.bow}" stroke-width="2.2" stroke-linecap="round"/>
    <path d="M7.4 42.7 L43.4 29.3" stroke="${C.hair}" stroke-width="1.2" stroke-linecap="round"/>
    <path d="${FROG}" fill="${C.board}"/></g>
</svg>`,
  glyph: `
  <g data-part="violin"><path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <path class="ko" d="${TAIL}"/>
    <rect class="gap" ${BOARD}/><rect ${BOARD}/><path d="${SCROLL}"/><circle class="ko" cx="19" cy="5.8" r="1.3"/></g>
  <g data-part="bow"><path class="gap" d="M5.3 39.3 L43.5 26.1 L44.3 28.3 L6.1 41.5 Z"/><path d="M5.3 39.3 L43.5 26.1 L44.3 28.3 L6.1 41.5 Z"/>
    <path class="gap" d="${FROG}"/><path d="${FROG}"/></g>`,
  line: `
  <g data-part="violin"><path class="s" d="${BODY}"/>
    <rect class="s ac" ${BOARD}/><path class="s" d="${SCROLL}"/></g>
  <g data-part="bow"><path d="M${BOW_A} L${BOW_B}"/><path class="s ac" d="${FROG}"/></g>`,
  parts: { violin: null, bow: null },
  motion: [
    // Slide along the bow's own line (direction 39, -14.5), out and back.
    { verb: "slide", sfx: "music", part: "bow", by: [-7, 2.5], hold: 380, material: "none" },
    { verb: "ring", part: "violin", pivot: [19, 45], style: "swing", amp: 3, cycles: 2, tone: "none" },
  ],
};
