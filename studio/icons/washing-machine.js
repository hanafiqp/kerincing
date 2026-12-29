import { solid, gloss } from "./kit.js";
const C = { base: "#4C6EF5", shade: "#3451C9", light: "#DCE4FF", glass: "#CFEFFF", sock: "#FF6B9A", lamp: "#2B3A8C", glow: "#FFD23F" };
const BODY = "M11 4 H37 A5 5 0 0 1 42 9 V39 A5 5 0 0 1 37 44 H11 A5 5 0 0 1 6 39 V9 A5 5 0 0 1 11 4 Z";
const CX = 24, CY = 28.5;
const disc = (r, cx = CX, cy = CY) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Inside the drum: two opposed swirls of laundry, off-centre so the spin reads.
const WASH = "M16.2 30 C18 36 28 36.5 31 31.5 C26.5 33.5 20.5 33.2 16.2 30 Z";
const WASH2 = "M31.8 27 C30 21 20 20.5 17 25.5 C21.5 23.5 27.5 23.8 31.8 27 Z";
export default {
  name: "washing-machine", label: "Washing machine", group: "Housekeeping", story: "Drum tumbles, machine shakes, lamp on", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="machine">
    ${solid(BODY, C, 1.5)}
    <rect x="6" y="12.6" width="36" height="1.6" fill="${C.shade}"/>
    <rect class="dt" x="17" y="7.6" width="9" height="2.2" rx="1.1" fill="${C.light}"/>
    <circle cx="35" cy="8.6" r="2.6" fill="${C.light}"/>
    <circle cx="12" cy="8.6" r="1.8" fill="${C.lamp}"/>
    <circle data-part="lamp" cx="12" cy="8.6" r="1.8" fill="${C.glow}" opacity="0"/>
    <path d="${disc(12)}" fill="${C.shade}"/>
    <path d="${disc(8.8)}" fill="${C.glass}"/>
    <g data-part="drum"><path d="${WASH}" fill="${C.sock}"/><path d="${WASH2}" fill="${C.light}"/></g>
    <rect class="dt" x="35.4" y="25.5" width="2" height="6" rx="1" fill="${C.light}"/>
    ${gloss(10, 16.5, 6)}</g>
</svg>`,
  glyph: `
  <g data-part="machine">
    <path d="${BODY}"/><rect class="ko" x="6" y="12.6" width="36" height="1.8"/>
    <circle class="ko" cx="35" cy="8.6" r="2.4"/><rect class="ko dt" x="17" y="7.6" width="9" height="2.2" rx="1.1"/>
    <circle class="ko" cx="12" cy="8.6" r="1.8"/><circle data-part="lamp" class="lit" cx="12" cy="8.6" r="2.2" opacity="0"/>
    <path class="gap" d="${disc(12)}"/><path d="${disc(12)}"/><path class="ko" d="${disc(8.8)}"/>
    <g data-part="drum"><path d="${WASH}"/><path d="${WASH2}"/></g></g>`,
  line: `
  <g data-part="machine">
    <path class="s" d="${BODY}"/><path d="M6 13.5 H42"/>
    <circle class="s" cx="35" cy="8.6" r="2"/><path class="dt" d="M18 8.6 H25"/>
    <circle class="dot" cx="12" cy="8.6" r="1"/><circle data-part="lamp" class="lit" cx="12" cy="8.6" r="2.4" opacity="0"/>
    <path class="s" d="${disc(12)}"/><path class="s lt" d="${disc(8.6)}"/>
    <g data-part="drum"><path d="M17.5 30.5 C20 34.5 27 35 30 32"/><path d="M30.5 26.5 C28 22.5 21 22 18 25"/></g></g>`,
  parts: { machine: null, lamp: "machine", drum: "machine" },
  motion: [
    { verb: "light", sfx: "water", glow: "lamp", hold: 1100, tone: "hum" },
    { verb: "spin", part: "drum", pivot: [CX, CY], turns: 3, duration: 1300, sound: "whirr", delay: 120 },
    { verb: "ring", part: "machine", pivot: [24, 44], style: "rattle", amp: 2.5, tone: "none", delay: 250 },
  ],
};
