import { solid, gloss } from "./kit.js";
const C = { base: "#5468FF", shade: "#3A4BD6", light: "#FFF3D6", ink: "#3A4BD6", amber: "#FFB547" };
// Flight board hung from the ceiling on two rods: one display window with two lines.
// The lower line is a slat that flips over on its middle axis to show the next flight.
const BOARD = "M8 8 H40 A4 4 0 0 1 44 12 V36 A4 4 0 0 1 40 40 H8 A4 4 0 0 1 4 36 V12 A4 4 0 0 1 8 8 Z";
const PANEL = "M10.5 12 H37.5 A2.5 2.5 0 0 1 40 14.5 V33.5 A2.5 2.5 0 0 1 37.5 36 H10.5 A2.5 2.5 0 0 1 8 33.5 V14.5 A2.5 2.5 0 0 1 10.5 12 Z";
const SLAT = "M8 24 H40 V33.5 A2.5 2.5 0 0 1 37.5 36 H10.5 A2.5 2.5 0 0 1 8 33.5 Z";
const dash = (x, y, w, fill, cls = "dt") => `<rect class="${cls}" x="${x}" y="${y}" width="${w}" height="3" rx="1.5" fill="${fill}"/>`;
export default {
  name: "departure-board", label: "Departure board", group: "Airport", story: "Bottom line flips to the next flight", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect class="dt" x="13" y="3.5" width="2" height="5" fill="${C.shade}"/><rect class="dt" x="33" y="3.5" width="2" height="5" fill="${C.shade}"/>
  ${solid(BOARD, C, 1.6)}
  <path d="${PANEL}" fill="${C.light}"/>
  ${dash(11, 16.5, 8, C.amber, "")}${dash(22, 16.5, 14, C.ink + "80")}
  <g data-part="back" opacity="0"><path d="${SLAT}" fill="#FFE3A3"/>${dash(11, 28.5, 8, C.amber, "")}${dash(22, 28.5, 10, C.ink + "80")}</g>
  <g data-part="slat"><path d="${SLAT}" fill="${C.light}"/><rect x="8" y="24" width="32" height="1" fill="${C.shade}" opacity=".35"/>
    ${dash(11, 28.5, 8, C.amber, "")}${dash(22, 28.5, 12, C.ink + "80")}</g>
</svg>`,
  glyph: `
  <rect class="dt" x="13" y="3.5" width="2.4" height="5"/><rect class="dt" x="32.6" y="3.5" width="2.4" height="5"/>
  <path d="${BOARD}"/>
  <path class="ko" d="${PANEL}"/>
  <rect x="11" y="16.5" width="10" height="3" rx="1.5"/>
  <g data-part="back" opacity="0"><path class="ko" d="${SLAT}"/><rect x="27" y="28.5" width="10" height="3" rx="1.5"/></g>
  <g data-part="slat"><path class="ko" d="${SLAT}"/><rect x="8" y="24" width="32" height="1.4"/><rect x="11" y="28.5" width="10" height="3" rx="1.5"/></g>`,
  line: `
  <path class="dt" d="M14 4 V8 M34 4 V8"/>
  <path class="s" d="${BOARD}"/>
  <path class="s lt" d="${PANEL}"/><path d="M12.5 18 H19"/>
  <g data-part="back" opacity="0"><path class="s lt" d="${SLAT}"/><path d="M29 30 H35.5"/></g>
  <g data-part="slat"><path class="s lt" d="${SLAT}"/><path d="M12.5 30 H19"/></g>`,
  parts: { back: null, slat: null },
  motion: [{ verb: "open", sfx: "typing", part: "slat", hinge: [24, 30], mode: "fold", fold: -1, back: "back", hold: 480, material: "paper" }],
  pen: { 1: [38, 7.4], 2: 0 },
};
