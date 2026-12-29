import { solid, gloss } from "./kit.js";
const C = { base: "#FFBE2E", shade: "#D9921A", light: "#FFF0C4", note: "#FF6B5B" };
// Trumpet from the side, bell to the right: mouthpiece and lead pipe, a block of three valves,
// the tuning loop underneath and a flared bell. The valves go down and a note blasts out.
const PIPE = "M6.5 20.5 H31 V26 H6.5 A2.75 2.75 0 0 1 6.5 20.5 Z";
const BELL = "M28 20.5 H31 C36 20.5 39.5 18 41.8 13.2 A1.6 1.6 0 0 1 44 14 V32.5 A1.6 1.6 0 0 1 41.8 33.3 C39.5 28.5 36 26 31 26 H28 Z";
const LOOP = "M11 29.5 H29 A3.5 3.5 0 0 1 32.5 33 A3.5 3.5 0 0 1 29 36.5 H11 A3.5 3.5 0 0 1 7.5 33 A3.5 3.5 0 0 1 11 29.5 Z";
const BLOCK = `x="14" y="17" width="13" height="15" rx="2"`;
const note = (x, y) => `M${x} ${y} H${x + 2.2} C${x + 5.4} ${y + 1} ${x + 7.2} ${y + 3} ${x + 6.2} ${y + 6} C${x + 5.4} ${y + 4.6} ${x + 4} ${y + 3.8} ${x + 2.2} ${y + 3.8} V${y + 11} A3.6 2.8 -20 1 1 ${x} ${y + 9.6} Z`;
const NOTE = note(37, 0.5);
const VX = [16.5, 20.5, 24.5];
export default {
  name: "trumpet", label: "Trumpet", group: "Music", story: "Valves press, a fanfare blares", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="note" d="${NOTE}" fill="${C.note}" opacity="0"/>
  <g data-part="horn">
    ${solid(LOOP, C, 1.2)}
    <g data-part="valves">${VX.map((x) => `<rect x="${x - 1.2}" y="12.5" width="2.4" height="5" fill="${C.shade}"/><rect x="${x - 2}" y="10.5" width="4" height="2.4" rx="1.2" fill="${C.light}"/>`).join("")}</g>
    ${solid(PIPE, C, 1.2)}${solid(BELL, C, 1.2)}
    <rect x="2.5" y="21.6" width="5" height="3.3" rx="1.4" fill="${C.shade}"/>
    ${solid(`M16 17 H25 A2 2 0 0 1 27 19 V30 A2 2 0 0 1 25 32 H16 A2 2 0 0 1 14 30 V19 A2 2 0 0 1 16 17 Z`, C, 1.2)}
    <rect class="dt" x="14" y="23" width="13" height="1.4" fill="${C.shade}" opacity=".6"/>
    <ellipse cx="42.6" cy="23.25" rx="1.3" ry="8.4" fill="${C.shade}"/>
    ${gloss(8, 21.6, 5)}${gloss(31, 19.2, 6)}</g>
</svg>`,
  glyph: `
  <path data-part="note" d="${NOTE}" opacity="0"/>
  <g data-part="horn">
    <path d="${LOOP}" fill-rule="evenodd"/><rect class="ko" x="11" y="32" width="18" height="2" rx="1"/>
    <g data-part="valves">${VX.map((x) => `<rect x="${x - 1}" y="11" width="2" height="7"/><rect x="${x - 2}" y="10" width="4" height="2.6" rx="1.3"/>`).join("")}</g>
    <path d="${PIPE}"/><path d="${BELL}"/><rect x="2.5" y="21.6" width="5" height="3.3" rx="1.4"/>
    <rect class="gap" ${BLOCK}/><rect ${BLOCK}/><rect class="ko" x="17" y="20" width="7" height="2" rx="1"/></g>`,
  line: `
  <path data-part="note" class="s" d="${NOTE}" opacity="0"/>
  <g data-part="horn">
    <path class="s" d="${LOOP}"/>
    <g data-part="valves"><path d="M16.5 11.5 V16 M20.5 11.5 V16 M24.5 11.5 V16"/></g>
    <path class="s" d="${PIPE}"/><path class="s" d="${BELL}"/><path d="M3.5 23.25 H6"/>
    <rect class="s" ${BLOCK}/><path d="M41.8 17.5 V29"/></g>`,
  parts: { note: null, horn: null, valves: "horn" },
  motion: [
    { verb: "press", sfx: "trumpet", part: "valves", depth: 2.2, hold: 380, glow: "note" },
    { verb: "ring", part: "horn", pivot: [4, 23], style: "swing", amp: 3, cycles: 2, tone: "none", delay: 60 },
  ],
};
