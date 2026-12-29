import { solid, gloss } from "./kit.js";
const C = { base: "#45B3E6", shade: "#2689BD", light: "#DDF2FF", note: "#FFB938" };
// Concert flute held across, tilted up to the right. Lip plate near the left end, keys along the tube.
const TILT = `transform="rotate(-30 24 24)"`;
const TUBE = "M8 19 H40 A5 5 0 0 1 45 24 A5 5 0 0 1 40 29 H8 A5 5 0 0 1 3 24 A5 5 0 0 1 8 19 Z";
// Eighth note that shows up when the flute plays.
// Stem top-left at (x, y); the head hangs left of the stem foot.
const note = (x, y) => `M${x} ${y} H${x + 2.2} C${x + 5.4} ${y + 1} ${x + 7.2} ${y + 3} ${x + 6.2} ${y + 6} C${x + 5.4} ${y + 4.6} ${x + 4} ${y + 3.8} ${x + 2.2} ${y + 3.8} V${y + 11} A3.6 2.8 -20 1 1 ${x} ${y + 9.6} Z`;
const NOTE = note(10, 4);
const KEYS = [23, 29.5, 36];
export default {
  name: "flute", label: "Flute", group: "Music", story: "Keys flutter, a bright trill sings", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="note" d="${NOTE}" fill="${C.note}" opacity="0"/>
  <g data-part="flute"><g ${TILT}>
    ${solid(TUBE, C, 1.4)}
    <rect class="dt" x="16" y="19" width="1.6" height="10" fill="${C.shade}"/>
    <ellipse cx="10" cy="24" rx="3.4" ry="2.4" fill="${C.light}"/><ellipse cx="10" cy="24" rx="1.4" ry="1" fill="${C.shade}"/>
    ${gloss(20, 20.6, 20)}
    <g data-part="keys">${KEYS.map((x) => `<circle cx="${x}" cy="24.6" r="2.1" fill="${C.light}"/>`).join("")}</g></g></g>
</svg>`,
  glyph: `
  <path data-part="note" d="${NOTE}" opacity="0"/>
  <g data-part="flute"><g ${TILT}>
    <path d="${TUBE}"/><ellipse class="ko" cx="10" cy="24" rx="2.8" ry="1.8"/>
    <g data-part="keys">${KEYS.map((x) => `<circle class="ko" cx="${x}" cy="24" r="1.7"/>`).join("")}</g></g></g>`,
  line: `
  <path data-part="note" class="s" d="${NOTE}" opacity="0"/>
  <g data-part="flute"><g ${TILT}>
    <path class="s" d="${TUBE}"/>
    <g data-part="keys">${KEYS.map((x) => `<circle class="dot" cx="${x}" cy="24" r="1"/>`).join("")}</g></g></g>`,
  parts: { note: null, flute: null, keys: "flute" },
  motion: [
    { verb: "press", sfx: "whistle", part: "keys", depth: 1.2, hold: 260, glow: "note" },
    { verb: "ring", part: "flute", pivot: [24, 24], style: "swing", amp: 3, cycles: 2, tone: "none" },
  ],
};
