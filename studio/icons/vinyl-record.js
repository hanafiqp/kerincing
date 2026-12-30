import { solid, gloss } from "./kit.js";
const C = { base: "#8C5CF0", shade: "#6438C4", light: "#FFF1D6", sleeve: "#FF8A3D", sleeveShade: "#D9661E" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// A coloured vinyl half out of its square sleeve. The disc spins; one groove arc and the label's
// half-moon show it turning.
const SLEEVE = "M7 4 H27 A3 3 0 0 1 30 7 V27 A3 3 0 0 1 27 30 H7 A3 3 0 0 1 4 27 V7 A3 3 0 0 1 7 4 Z";
const DISC = disc(27, 27, 17);
const LABEL = disc(27, 27, 6);
const HALF = "M21 27 A6 6 0 0 1 33 27 Z";
const GROOVE = "M15 22 A13 13 0 0 1 22 15";
export default {
  name: "vinyl-record", label: "Vinyl record", group: "Music", story: "The record spins and plays a tune", color: C.base, accent: C.sleeve,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(SLEEVE, { base: C.sleeve, shade: C.sleeveShade }, 1.4)}
  <rect class="dt" x="8" y="8" width="9" height="2.2" rx="1.1" fill="${C.light}" opacity=".8"/>
  <path class="sh" d="${DISC}" fill="${C.shade}" transform="translate(0 1.6)"/>
  <g data-part="disc">
    <path d="${DISC}" fill="${C.base}"/>
    <circle class="dt" cx="27" cy="27" r="13" fill="none" stroke="${C.shade}" stroke-width="1" opacity=".7"/>
    <circle class="dt" cx="27" cy="27" r="9.5" fill="none" stroke="${C.shade}" stroke-width="1" opacity=".7"/>
    <path d="${GROOVE}" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/>
    <path d="${LABEL}" fill="${C.light}"/><path d="${HALF}" fill="${C.sleeve}"/>
    <circle cx="27" cy="27" r="1.2" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <path d="${SLEEVE}"/>
  <g data-part="disc"><path class="gap" d="${DISC}"/><path d="${DISC}"/>
    <path class="ko" d="M13.9 21.8 A14 14 0 0 1 21.8 13.9 L22.4 16.6 A11.2 11.2 0 0 0 16.6 22.4 Z"/>
    <path class="ko" d="${LABEL}"/><circle cx="27" cy="27" r="2"/></g>`,
  line: `
  <path class="s ac" d="${SLEEVE}"/>
  <g data-part="disc"><path class="s" d="${DISC}"/><path d="${GROOVE}"/>
    <path class="s lt" d="${LABEL}"/><circle class="dot" cx="27" cy="27" r="1"/></g>`,
  parts: { disc: null },
  motion: [{ verb: "spin", sfx: "music", part: "disc", pivot: [27, 27], turns: 2, duration: 1400 }],
  pen: { 0: [11.6, 6.9], 1: [59.6, 7.3] },
};
