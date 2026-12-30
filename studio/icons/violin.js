import { solid, gloss } from "./kit.js";
const C = { base: "#E8693A", shade: "#B9461E", light: "#FFE1CF", board: "#6B3A22", bow: "#F0B25A", hair: "#FFF4E2" };
// Violin standing up, scroll and pegs on top, a narrow waist, with the bow laid across
// the strings. The bow draws along its own line and back while the violin sways and sings.
const BODY = "M19 13 C25.5 13 30 15.6 30 19.8 C30 23.2 26 24.4 26 27 C26 29.4 32 30.6 32 36 C32 41.2 26 43.5 19 43.5 C12 43.5 6 41.2 6 36 C6 30.6 12 29.4 12 27 C12 24.4 8 23.2 8 19.8 C8 15.6 12.5 13 19 13 Z";
const BOARD = `x="16.5" y="7.5" width="5" height="19.5" rx="2"`;
const SCROLL = "M19 2.2 A3.4 3.4 0 0 1 19 9 A3.4 3.4 0 0 1 19 2.2 Z";
const TAIL = "M17.4 37 H20.6 L21.3 41 A1 1 0 0 1 20.3 42 H17.7 A1 1 0 0 1 16.7 41 Z";
// Bow: a straight stick from the frog (4, 34) to the tip (42, 21.7).
const BOW = `x="4" y="32.2" width="41" height="3.6" rx="1.8" transform="rotate(-18 4 34)"`;
export default {
  name: "violin", label: "Violin", group: "Music", story: "Bow draws across, the violin sings", color: C.base, accent: C.bow,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="violin">
    <path class="dt" d="M14.4 10.6 H23.6" stroke="${C.board}" stroke-width="2" stroke-linecap="round"/>
    ${solid(BODY, C, 1.4)}
    <path class="dt" d="M12.6 34.4 C13.8 35.8 13.6 37.4 12.4 38.8 M25.4 34.4 C24.2 35.8 24.4 37.4 25.6 38.8" fill="none" stroke="${C.board}" stroke-width="1.2" stroke-linecap="round"/>
    <path d="${TAIL}" fill="${C.board}"/>
    <rect ${BOARD} fill="${C.board}"/>
    <path d="${SCROLL}" fill="${C.shade}"/><circle cx="19" cy="5.6" r="1.3" fill="${C.board}"/>
    <path class="dt" d="M18.2 9 V37 M19.8 9 V37" stroke="${C.hair}" stroke-width=".6" opacity=".8"/>
    ${gloss(12.5, 16.4, 4)}</g>
  <g data-part="bow"><g transform="rotate(-18 4 34)">
    <path d="M5 33 H44" stroke="${C.bow}" stroke-width="2.4" stroke-linecap="round"/>
    <path d="M6 35.4 H43" stroke="${C.hair}" stroke-width="1.4" stroke-linecap="round"/>
    <rect x="4.4" y="32.6" width="4.6" height="3.6" rx="1" fill="${C.board}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="violin"><path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <rect class="gap" ${BOARD}/><rect ${BOARD}/><path d="${SCROLL}"/><circle class="ko" cx="19" cy="5.6" r="1.3"/></g>
  <g data-part="bow"><rect class="gap" ${BOW}/><rect ${BOW}/></g>`,
  line: `
  <g data-part="violin"><path class="s" d="${BODY}"/>
    <rect class="s" ${BOARD}/><path class="s" d="${SCROLL}"/></g>
  <g data-part="bow"><rect class="s ac" ${BOW}/></g>`,
  parts: { violin: null, bow: null },
  motion: [
    // Slide along the bow's own line, out and back.
    { verb: "slide", sfx: "bow", part: "bow", by: [4, -1.3], hold: 380, material: "none" },
    { verb: "ring", part: "violin", pivot: [19, 43], style: "swing", amp: 3, cycles: 2, tone: "none" },
  ],
  pen: { 0: [5.6, 7.1], 1: "M19 8.8 L19 25.7", 3: "M43.7 34 L5.3 34" },
};
