import { solid, gloss } from "./kit.js";
const C = { base: "#FF6B6B", shade: "#D94848", light: "#FFF2D9", sweep: "#35D483", blip: "#35D483" };
// A radar scope on a short foot: round bezel, cream screen, a green sweep that turns, and a blip.
const FOOT = "M17 35 H31 L33.5 41.5 A1.5 1.5 0 0 1 32 43.5 H16 A1.5 1.5 0 0 1 14.5 41.5 Z";
const BEZEL = "M8 21 A16 16 0 1 0 40 21 A16 16 0 1 0 8 21 Z";
const SWEEP = "M24 21 L24 9.5 A11.5 11.5 0 0 1 33.96 15.25 Z";
export default {
  name: "radar", label: "Radar", group: "Maps & places", story: "Sweep circles round, a blip pings", color: C.base, accent: C.sweep,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FOOT, C, 1.2)}
  ${solid(BEZEL, C, 1.4)}
  <circle cx="24" cy="21" r="12" fill="${C.light}"/>
  <circle class="dt" cx="24" cy="21" r="6.5" fill="none" stroke="${C.sweep}" stroke-opacity=".5" stroke-width="1.4"/>
  <g data-part="sweep"><path d="${SWEEP}" fill="${C.sweep}"/></g>
  <circle data-part="blip" cx="18" cy="27" r="2.6" fill="${C.blip}" opacity="0"/>
  <circle cx="24" cy="21" r="1.8" fill="${C.shade}"/>
</svg>`,
  glyph: `
  <path d="${FOOT}"/>
  <path class="gap" d="${BEZEL}"/><path d="${BEZEL}"/><circle class="ko" cx="24" cy="21" r="12"/>
  <g data-part="sweep"><path d="${SWEEP}"/></g>
  <circle data-part="blip" cx="18" cy="27" r="2.6" opacity="0"/>`,
  line: `
  <path class="s" d="${FOOT}"/>
  <path class="s" d="${BEZEL}"/><circle class="s lt" cx="24" cy="21" r="11.5"/>
  <g data-part="sweep"><path class="s ac" d="${SWEEP}"/></g>
  <circle data-part="blip" class="s ac" cx="18" cy="27" r="2.6" opacity="0"/>`,
  parts: { sweep: null, blip: null },
  motion: [
    { verb: "spin", part: "sweep", pivot: [24, 21], turns: 1, duration: 1100, sound: "none" },
    { verb: "light", glow: "blip", blink: 2, hold: 200, delay: 600, tone: "none", sfx: "beep" },
  ],
  pen: { 1: [56.6, 7] },
};
