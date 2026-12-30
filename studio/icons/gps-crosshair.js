import { solid, gloss } from "./kit.js";
const C = { base: "#3D8BFF", shade: "#246AD6", light: "#E0ECFF" };
// A GPS locate button: a round ring with four tick tabs and a dot in the middle.
const DISC = "M10 24 A14 14 0 1 0 38 24 A14 14 0 1 0 10 24 Z";
const TICKS = [[21.5, 4.5, 5, 7], [21.5, 36.5, 5, 7], [4.5, 21.5, 7, 5], [36.5, 21.5, 7, 5]];
const tick = ([x, y, w, h], extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="2"${extra}/>`;
export default {
  name: "gps-crosshair", label: "Locate", group: "Maps & places", story: "Crosshair turns, locks on, beeps", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="ring">${TICKS.map((t) => tick(t, ` fill="${C.shade}"`)).join("")}
    ${solid(DISC, C, 1.4)}<circle cx="24" cy="24" r="9.5" fill="${C.light}"/>
    <path class="hl" d="M14 21 A10.5 10.5 0 0 1 20 14.5" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>
  <g data-part="dot"><circle cx="24" cy="24" r="4.5" fill="${C.base}"/></g>
</svg>`,
  glyph: `
  <g data-part="ring">${TICKS.map((t) => tick(t)).join("")}<path d="${DISC}"/><circle class="ko" cx="24" cy="24" r="9.5"/></g>
  <g data-part="dot"><circle cx="24" cy="24" r="4.5"/></g>`,
  line: `
  <g data-part="ring">${TICKS.map((t) => tick(t, ` class="s"`)).join("")}<path class="s" d="${DISC}"/><circle class="s lt" cx="24" cy="24" r="9"/></g>
  <g data-part="dot"><circle class="s" cx="24" cy="24" r="4"/></g>`,
  parts: { ring: null, dot: null },
  motion: [
    { verb: "spin", part: "ring", pivot: [24, 24], turns: 0.25, duration: 500, sound: "none" },
    { verb: "pop", part: "dot", scale: 1.5, beats: 2, gap: 120, delay: 450, tone: "none", sfx: "beep" },
  ],
  pen: { 4: [51.8, 6.4] },
};
