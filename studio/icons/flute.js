import { solid, gloss } from "./kit.js";
const C = { base: "#45B3E6", shade: "#2689BD", light: "#DDF2FF", key: "#FFC93D", note: "#FFB938" };
// Concert flute held across, tilted up to the right: a long slim tube, the oval lip plate wrapped round
// it near the left end and three round key cups along the rest.
const TILT = `transform="rotate(-36 24 24)"`;
const TUBE = "M3.5 18.8 H44.5 A2.5 2.5 0 0 1 47 21.3 V26.7 A2.5 2.5 0 0 1 44.5 29.2 H3.5 A2.5 2.5 0 0 1 1 26.7 V21.3 A2.5 2.5 0 0 1 3.5 18.8 Z";
const LIP = `cx="11" cy="24" rx="5.4" ry="7.4"`;
// Eighth note that shows up when the flute plays.
// Stem top-left at (x, y); the head hangs left of the stem foot.
const note = (x, y) => `M${x} ${y} H${x + 2.2} C${x + 5.4} ${y + 1} ${x + 7.2} ${y + 3} ${x + 6.2} ${y + 6} C${x + 5.4} ${y + 4.6} ${x + 4} ${y + 3.8} ${x + 2.2} ${y + 3.8} V${y + 11} A3.6 2.8 -20 1 1 ${x} ${y + 9.6} Z`;
const NOTE = note(10, 6);
const KEYS = [24, 31.5, 39];
export default {
  name: "flute", label: "Flute", group: "Music", story: "Keys flutter, a soft tune floats", color: C.base, accent: C.key,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="note" d="${NOTE}" fill="${C.note}" opacity="0"/>
  <g data-part="flute"><g ${TILT}>
    ${solid(TUBE, C, 1.4)}
    <rect class="dt" x="18" y="18.8" width="1.6" height="10.4" fill="${C.shade}"/>
    ${gloss(21, 20.4, 23)}
    <ellipse ${LIP} fill="${C.key}"/><ellipse cx="11" cy="24" rx="1.6" ry="2.2" fill="${C.shade}"/>
    <g data-part="keys">${KEYS.map((x) => `<circle cx="${x}" cy="24" r="2.7" fill="${C.light}"/>`).join("")}</g></g></g>
</svg>`,
  glyph: `
  <path data-part="note" d="${NOTE}" opacity="0"/>
  <g data-part="flute"><g ${TILT}>
    <path d="${TUBE}"/><ellipse class="gap" ${LIP}/><ellipse ${LIP}/><ellipse class="ko" cx="11" cy="24" rx="1.7" ry="2.4"/>
    <g data-part="keys">${KEYS.map((x) => `<circle class="ko" cx="${x}" cy="24" r="2.1"/>`).join("")}</g></g></g>`,
  line: `
  <path data-part="note" class="s" d="${NOTE}" opacity="0"/>
  <g data-part="flute"><g ${TILT}>
    <path class="s" d="${TUBE}"/><ellipse class="s ac" ${LIP}/><circle class="dot" cx="11" cy="24" r="1"/>
    <g data-part="keys">${KEYS.map((x) => `<circle class="dot" cx="${x}" cy="24" r="1"/>`).join("")}</g></g></g>`,
  parts: { note: null, flute: null, keys: "flute" },
  motion: [
    // "boot" is a rising run of soft sine notes, the closest preset to a flute.
    { verb: "press", sfx: "flute", part: "keys", depth: 1.2, hold: 260, glow: "note" },
    { verb: "ring", part: "flute", pivot: [24, 24], style: "swing", amp: 3, cycles: 2, tone: "none" },
  ],
  pen: { 1: [56, 7.4] },
};
