import { solid } from "./kit.js";
const C = { base: "#22B8A6", shade: "#14897B", light: "#FFF3DE", peg: "#FFB52E", pegShade: "#D98C0A", rope: "#9AA5BD" };
// A pair of socks pegged to a washing line, toes to the right.
const SOCK = "M5 10 H15 V25 C15 27 16.4 28 18.4 28.8 C23.6 31 23.2 38.4 17.8 40.2 C12.6 42 7.4 40.6 5.8 35.8 C5.2 33.8 5 31.6 5 29 Z";
const TOE = "M16.2 27.6 C17 28.2 17.6 28.5 18.4 28.8 C23.6 31 23.2 38.4 17.8 40.2 C16.6 40.6 15.4 40.8 14.2 40.8 C13 36 13.6 31 16.2 27.6 Z";
const CUFF = "M5 9 H15 A1 1 0 0 1 16 10 V14.5 A1 1 0 0 1 15 15.5 H5 A1 1 0 0 1 4 14.5 V10 A1 1 0 0 1 5 9 Z";
const PEG = (x, extra) => `<rect ${extra} x="${x - 2}" y="4" width="4" height="9" rx="1.6"/>`;
const ROPE = "M4 7 Q24 9.4 44 7";
const sock = (l) => l === "svg"
  ? `${solid(SOCK, C, 1.2)}<path d="${TOE}" fill="${C.light}"/><path d="${CUFF}" fill="${C.light}"/><rect class="dt" x="5" y="18" width="10" height="2.4" fill="${C.shade}"/>`
  : l === "glyph" ? `<path d="${SOCK}"/><path d="${CUFF}"/><path class="ko" d="M4 15.5 H16 V17.3 H4 Z"/><path class="ko" d="M15.4 27 L17 28.2 C14.6 31.6 14 36 15 41 H13.2 C12.2 36 12.8 31 15.4 27 Z"/>`
  : `<path class="s" d="${SOCK}"/><path class="s lt" d="${TOE}"/><path class="s lt" d="${CUFF}"/>`;
const body = (l, peg) => `
  <path d="${ROPE}" ${l === "svg" ? `fill="none" stroke="${C.rope}" stroke-width="2" stroke-linecap="round"` : ""}/>
  <g data-part="left">${sock(l)}${PEG(10, peg)}</g>
  <g data-part="right"><g transform="translate(21 0)">${sock(l)}${PEG(10, peg)}</g></g>`;
export default {
  name: "socks", label: "Socks", group: "Clothing", story: "Socks dance on the washing line", color: C.base, accent: C.peg,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">${body("svg", `fill="${C.peg}"`)}
</svg>`,
  glyph: `
  <path d="M4 6 Q24 8.4 44 6 V8 Q24 10.4 4 8 Z"/>
  <g data-part="left">${sock("glyph")}${PEG(10, `class="gap"`)}${PEG(10, "")}</g>
  <g data-part="right"><g transform="translate(21 0)">${sock("glyph")}${PEG(10, `class="gap"`)}${PEG(10, "")}</g></g>`,
  line: body("line", `class="s ac"`),
  parts: { left: null, right: null },
  motion: [
    { verb: "ring", part: "left", pivot: [10, 7.6], amp: 13, cycles: 2, tone: "none", sfx: "wind" },
    { verb: "ring", part: "right", pivot: [31, 8], amp: 13, cycles: 2, tone: "none", sfx: "none", delay: 170 },
  ],
  pen: { 1: [66.2, 6.3], 2: "M16.87 28.8 L17.88 34.61 L15.29 39.89", 4: "M10 5.3 L10 11.7", 5: [67.4, 6.3], 6: "M16.87 28.8 L17.88 34.61 L15.29 39.89", 8: "M10 5.3 L10 11.7" },
};
