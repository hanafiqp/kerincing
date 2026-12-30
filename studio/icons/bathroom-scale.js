import { solid, gloss } from "./kit.js";
const C = { base: "#38B6FF", shade: "#1E8ED6", light: "#E3F4FF", needle: "#FF4D5E" };
// Seen from above: a square platform with a dial window and two foot pads, on a thin base.
const PLATE = "M13 5 H35 A7 7 0 0 1 42 12 V34 A7 7 0 0 1 35 41 H13 A7 7 0 0 1 6 34 V12 A7 7 0 0 1 13 5 Z";
const BASE = "M10 37 H38 A3.5 3.5 0 0 1 38 44 H10 A3.5 3.5 0 0 1 10 37 Z";
const WINDOW = "M17.5 9 H30.5 A4.5 4.5 0 0 1 35 13.5 V17.5 A4.5 4.5 0 0 1 30.5 22 H17.5 A4.5 4.5 0 0 1 13 17.5 V13.5 A4.5 4.5 0 0 1 17.5 9 Z";
// The needle turns round the bottom middle of the window; at rest it points to zero, up and left.
const PX = 24, PY = 20;
const NEEDLE = `M${PX - 1.3} ${PY} L${PX - 0.5} ${PY - 8} A0.5 0.5 0 0 1 ${PX + 0.5} ${PY - 8} L${PX + 1.3} ${PY} A1.3 1.3 0 0 1 ${PX - 1.3} ${PY} Z`;
const REST = `transform="rotate(-50 ${PX} ${PY})"`;
const oval = (cx, cy, rx, ry) => `M${cx - rx} ${cy} A${rx} ${ry} 0 1 0 ${cx + rx} ${cy} A${rx} ${ry} 0 1 0 ${cx - rx} ${cy} Z`;
const PADS = `${oval(17, 31.5, 4.2, 6)} ${oval(31, 31.5, 4.2, 6)}`;
const ticks = [-50, -25, 0, 25, 50].map((a) => `<rect class="dt" x="${PX - 0.5}" y="${PY - 10}" width="1" height="1.8" rx=".5" transform="rotate(${a} ${PX} ${PY})"/>`).join("");
export default {
  name: "bathroom-scale", label: "Bathroom scale", group: "Spa & wellness", story: "Step on, needle climbs, step off", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BASE}" fill="${C.shade}"/>
  <g data-part="plate">${solid(PLATE, C, 1.4)}
    <path d="${WINDOW}" fill="${C.light}"/>${ticks.replace(/<rect /g, `<rect fill="${C.shade}" `)}
    <path d="${PADS}" fill="${C.shade}" opacity=".55"/>
    <g data-part="needle"><g ${REST}><path d="${NEEDLE}" fill="${C.needle}"/></g></g>
    <circle class="dt" cx="${PX}" cy="${PY}" r="1.4" fill="${C.shade}"/>
    ${gloss(10, 7.5, 2)}</g>
</svg>`,
  glyph: `
  <path d="${BASE}"/>
  <g data-part="plate"><path class="gap" d="${PLATE}"/><path d="${PLATE}"/>
    <path class="ko" d="${WINDOW}"/>${ticks}
    <path class="ko" d="${PADS}"/>
    <g data-part="needle"><g ${REST}><path d="${NEEDLE}"/></g></g></g>`,
  line: `
  <path class="s" d="${BASE}"/>
  <g data-part="plate"><path class="s" d="${PLATE}"/>
    <path class="s lt" d="${WINDOW}"/>
    <path d="${PADS}"/>
    <g data-part="needle"><g ${REST}><path d="M${PX} ${PY} V${PY - 7.5}"/></g></g>
    <circle class="dot" cx="${PX}" cy="${PY}" r="1"/></g>`,
  parts: { plate: null, needle: "plate" },
  motion: [
    { verb: "press", part: "plate", depth: 1.6, hold: 850 },
    { verb: "spin", part: "needle", pivot: [PX, PY], style: "tick", steps: 3, step: 25, delay: 60 },
  ],
  pen: { 0: "M40.2 40.5 L7.8 40.5", 1: [34.4, 7.4] },
};
