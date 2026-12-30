import { solid } from "./kit.js";
const C = { base: "#E5383B", shade: "#B8222A", light: "#FFF3E6", hand: "#6E1015" };
const POLE = { base: "#F5B841", shade: "#CF9118" };
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
// Deadline marker: a red flag with a clock on it, on a pole that stands in a heavy base.
// The cloth snaps in the wind, then the clock beeps twice: time's up.
const CLOTH = "M14 7.5 H38.5 A2.5 2.5 0 0 1 40.6 11.2 C39.4 13.6 39.4 16.4 40.6 18.8 C41.8 21.2 40.6 26.5 38 26.5 H14 Z";
const STAFF = `x="11" y="6" width="3" height="34" rx="1.5"`;
const KNOB = disc(12.5, 5.5, 2.6);
const BASE = "M8 38.5 H17 A3 3 0 0 1 20 41.5 V43.5 H5 V41.5 A3 3 0 0 1 8 38.5 Z";
const FACE = disc(27, 17, 6.2);
export default {
  name: "deadline-flag", label: "Deadline flag", group: "Time", story: "Flag snaps, clock beeps: time's up", color: C.base, accent: POLE.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect ${STAFF} fill="${POLE.shade}"/>
  <path d="${KNOB}" fill="${POLE.base}"/>
  ${solid(BASE, POLE, 1.2)}
  <g data-part="cloth">${solid(CLOTH, C, 1.6)}
    <g data-part="clock"><path d="${FACE}" fill="${C.light}"/>
      <path d="M27 17 V13 M27 17 L29.8 18.6" fill="none" stroke="${C.hand}" stroke-width="2" stroke-linecap="round"/></g></g>
</svg>`,
  glyph: `
  <rect ${STAFF}/><path d="${KNOB}"/><path d="${BASE}"/>
  <g data-part="cloth"><path class="gap" d="${CLOTH}"/><path d="${CLOTH}"/>
    <g data-part="clock"><path class="ko" d="${FACE}"/><rect x="26.1" y="12.6" width="1.8" height="5.2" rx=".9"/>
      <rect x="26.1" y="16.1" width="1.8" height="4.4" rx=".9" transform="rotate(-60 27 17)"/></g></g>`,
  line: `
  <rect class="s ac" ${STAFF}/><path class="s ac" d="${KNOB}"/><path class="s ac" d="${BASE}"/>
  <g data-part="cloth"><path class="s" d="${CLOTH}"/>
    <g data-part="clock"><path class="s lt" d="${FACE}"/><path d="M27 17 V13.5 M27 17 L29.4 18.4"/></g></g>`,
  parts: { cloth: null, clock: "cloth" },
  motion: [
    { verb: "open", part: "cloth", hinge: [14, 17], mode: "fold", axis: "x", fold: 0.55, hold: 260, material: "soft", sfx: "wind" },
    { verb: "pop", part: "clock", scale: 1.3, beats: 2, gap: 90, tone: "none", sfx: "beep", delay: 520 },
  ],
  pen: { 0: "M12.5 7.3 L12.5 38.7", 2: "M6.3 41.01 L18.7 41.01", 3: [16.4, 6.5] },
};
