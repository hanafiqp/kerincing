import { solid, gloss } from "./kit.js";
const C = { base: "#22B07D", shade: "#14805A", light: "#D8F7EA", die: "#0E5F43" };
// A processor seen from above: square package, three legs on every side, bare die in the middle.
const BODY = "M14 9 H34 A5 5 0 0 1 39 14 V34 A5 5 0 0 1 34 39 H14 A5 5 0 0 1 9 34 V14 A5 5 0 0 1 14 9 Z";
const DIE = `x="16" y="16" width="16" height="16" rx="2.5"`;
const AT = [16, 24, 32];
const LEGS = AT.map((p) => `M${p} 4.5 V9 M${p} 39 V43.5 M4.5 ${p} H9 M39 ${p} H43.5`).join(" ");
const PINS = AT.map((p) => `<rect x="${p - 1.6}" y="4" width="3.2" height="40" rx="1.6"/><rect x="4" y="${p - 1.6}" width="40" height="3.2" rx="1.6"/>`).join("");
export default {
  name: "cpu", label: "CPU", group: "AI & hardware", story: "Chip clicks into place, die lights up", color: C.base,
  body: "ceramic", size: 0.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="chip"><g fill="#F2B33D">${PINS}</g>
    ${solid(BODY, C, 1.6)}<rect ${DIE} fill="${C.light}"/>
    <rect data-part="glow" ${DIE} fill="#FFD65C" opacity="0"/>
    <circle class="dt" cx="13.6" cy="34.4" r="1.4" fill="${C.light}"/>${gloss(14, 11.2, 9)}</g>
</svg>`,
  glyph: `
  <g data-part="chip"><g>${PINS}</g><path d="${BODY}"/><rect class="ko" ${DIE}/>
    <rect data-part="glow" x="19" y="19" width="10" height="10" rx="2" opacity="0"/><circle class="ko dt" cx="13.6" cy="34.4" r="1.4"/></g>`,
  line: `
  <g data-part="chip"><path d="${LEGS}"/><path class="s" d="${BODY}"/><rect class="s lt" ${DIE}/>
    <rect data-part="glow" class="lit" x="17" y="17" width="14" height="14" rx="1.8" opacity="0"/></g>`,
  parts: { chip: null, glow: "chip" },
  motion: [
    { verb: "press", sfx: "click", part: "chip", depth: 2.5, hold: 120 },
    { verb: "light", sfx: "beep", glow: "glow", blink: 1, hold: 450, delay: 260, tone: "none" },
  ],
  pen: { 2: [16.4, 6.2] },
};
