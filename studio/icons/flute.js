import { solid, gloss } from "./kit.js";
const C = { base: "#45B3E6", shade: "#2689BD", light: "#DDF2FF", note: "#FFB938" };
// Concert flute held across, tilted up to the right. Lip plate near the left end, keys along the tube.
const TILT = `transform="rotate(-30 24 24)"`;
const TUBE = "M7 20 H41 A4 4 0 0 1 45 24 A4 4 0 0 1 41 28 H7 A4 4 0 0 1 3 24 A4 4 0 0 1 7 20 Z";
// Eighth note that shows up when the flute plays.
const NOTE = "M9.4 5 H11.2 C13.8 5.8 15.4 7.4 14.5 9.9 C13.9 8.6 12.8 8 11.2 8 V13.4 A3 2.3 -20 1 1 9.4 12.2 Z";
const KEYS = [23, 29.5, 36];
export default {
  name: "flute", label: "Flute", group: "Music", story: "Keys flutter, a bright trill sings", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="note" d="${NOTE}" fill="${C.note}" opacity="0"/>
  <g data-part="flute"><g ${TILT}>
    ${solid(TUBE, C, 1.4)}
    <rect class="dt" x="16" y="20" width="1.6" height="8" fill="${C.shade}"/>
    <ellipse cx="10" cy="24" rx="3.4" ry="2.4" fill="${C.light}"/><ellipse cx="10" cy="24" rx="1.4" ry="1" fill="${C.shade}"/>
    ${gloss(20, 21.4, 20)}
    <g data-part="keys">${KEYS.map((x) => `<circle cx="${x}" cy="24.6" r="2.1" fill="${C.light}"/>`).join("")}</g></g></g>
</svg>`,
  glyph: `
  <path data-part="note" d="${NOTE}" opacity="0"/>
  <g data-part="flute"><g ${TILT}>
    <path d="${TUBE}"/><ellipse class="ko" cx="10" cy="24" rx="2.6" ry="1.6"/>
    <g data-part="keys">${KEYS.map((x) => `<circle class="ko" cx="${x}" cy="24" r="1.7"/>`).join("")}</g></g></g>`,
  line: `
  <path data-part="note" class="s" d="${NOTE}" opacity="0"/>
  <g data-part="flute"><g ${TILT}>
    <path class="s" d="${TUBE}"/><circle class="dot" cx="10" cy="24" r="1"/>
    <g data-part="keys">${KEYS.map((x) => `<circle class="dot" cx="${x}" cy="24" r="1"/>`).join("")}</g></g></g>`,
  parts: { note: null, flute: null, keys: "flute" },
  motion: [
    { verb: "press", sfx: "whistle", part: "keys", depth: 1.2, hold: 260, glow: "note" },
    { verb: "ring", part: "flute", pivot: [24, 24], style: "swing", amp: 3, cycles: 2, tone: "none" },
  ],
};
