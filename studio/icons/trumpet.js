import { solid, gloss } from "./kit.js";
const C = { base: "#FFBE2E", shade: "#D9921A", light: "#FFF0C4", note: "#FF6B5B" };
// Trumpet from the side, bell to the right: mouthpiece, lead pipe running into the flared bell, the
// long tuning loop hanging under it (you can see through it) and a block of three valves.
// The valves go down and a note blasts out.
const HORN = "M5 17 H28 C34.5 17 38.5 14.4 41 9.2 A1.6 1.6 0 0 1 44 10 V30.5 A1.6 1.6 0 0 1 41 31.3 C38.5 26.1 34.5 23.5 28 23.5 H5 Z";
const LOOP = "M16 19 H27 A9.75 9.75 0 0 1 27 38.5 H16 A9.75 9.75 0 0 1 16 19 Z M16 22 A5.25 5.25 0 0 0 16 32.5 H27 A5.25 5.25 0 0 0 27 22 Z";
const BLOCK = "M16.5 13.5 H26.5 A2 2 0 0 1 28.5 15.5 V26 A2 2 0 0 1 26.5 28 H16.5 A2 2 0 0 1 14.5 26 V15.5 A2 2 0 0 1 16.5 13.5 Z";
const MOUTH = `x="2.5" y="16" width="4.5" height="8.5" rx="1.6"`;
const note = (x, y) => `M${x} ${y} H${x + 2.2} C${x + 5.4} ${y + 1} ${x + 7.2} ${y + 3} ${x + 6.2} ${y + 6} C${x + 5.4} ${y + 4.6} ${x + 4} ${y + 3.8} ${x + 2.2} ${y + 3.8} V${y + 11} A3.6 2.8 -20 1 1 ${x} ${y + 9.6} Z`;
const NOTE = note(34.5, 1);
const VX = [16.5, 21.5, 26.5];
export default {
  name: "trumpet", label: "Trumpet", group: "Music", story: "Valves press, two bright blasts", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="note" d="${NOTE}" fill="${C.note}" opacity="0"/>
  <g data-part="horn">
    <path class="sh" d="${LOOP}" fill="${C.shade}" fill-rule="evenodd" transform="translate(0 1.2)"/><path d="${LOOP}" fill="${C.base}" fill-rule="evenodd"/>
    <g data-part="valves">${VX.map((x) => `<rect x="${x - 1}" y="9.5" width="2" height="5" fill="${C.shade}"/><rect x="${x - 2}" y="7.6" width="4" height="2.6" rx="1.3" fill="${C.shade}"/>`).join("")}</g>
    ${solid(HORN, C, 1.2)}
    <rect ${MOUTH} fill="${C.shade}"/>
    ${solid(BLOCK, C, 1.2)}
    <path class="dt" d="M19 15.5 V26 M24 15.5 V26" stroke="${C.shade}" stroke-width="1.2" stroke-linecap="round" opacity=".7"/>
    <ellipse class="dt" cx="42.6" cy="20.25" rx="1.2" ry="9.6" fill="${C.shade}"/>
    ${gloss(8, 18.2, 5)}${gloss(29.5, 18.2, 5)}</g>
</svg>`,
  glyph: `
  <path data-part="note" d="${NOTE}" opacity="0"/>
  <g data-part="horn">
    <path d="${LOOP}" fill-rule="evenodd"/>
    <g data-part="valves">${VX.map((x) => `<rect x="${x - 1.2}" y="8" width="2.4" height="8" rx="1.2"/>`).join("")}</g>
    <path d="${HORN}"/><rect ${MOUTH}/>
    <path class="gap" d="${BLOCK}"/><path d="${BLOCK}"/></g>`,
  line: `
  <path data-part="note" class="s" d="${NOTE}" opacity="0"/>
  <g data-part="horn">
    <path class="s" d="${LOOP}" fill-rule="evenodd"/>
    <g data-part="valves"><path d="${VX.map((x) => `M${x} 8.5 V14`).join(" ")}"/></g>
    <path class="s" d="${HORN}"/><rect class="s" ${MOUTH}/>
    <path class="s" d="${BLOCK}"/></g>`,
  parts: { note: null, horn: null, valves: "horn" },
  motion: [
    // "horn" is two short brassy blasts; the "trumpet" preset is an elephant's call.
    { verb: "press", sfx: "brass", part: "valves", depth: 2.6, hold: 380, glow: "note" },
    { verb: "ring", part: "horn", pivot: [4, 20], style: "swing", amp: 3, cycles: 2, tone: "none", delay: 60 },
  ],
  pen: { 3: [47, 7.4] },
};
