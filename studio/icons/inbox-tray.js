import { solid, gloss } from "./kit.js";
const C = {base: "#F783AC",shade: "#D6336C",light: "#FFF0F5",accent: "#E64980",accentShade: "#C2255C"};
const WALL = "M9 21 H39 A2 2 0 0 1 40.8 22.2 L44 30 H4 L7.2 22.2 A2 2 0 0 1 9 21 Z";
const FRONT = "M4 30 H15 A2 2 0 0 1 17 32 A3 3 0 0 0 20 35 H28 A3 3 0 0 0 31 32 A2 2 0 0 1 33 30 H44 V39 A4 4 0 0 1 40 43 H8 A4 4 0 0 1 4 39 Z";
export default {
  name: "inbox-tray", label: "Inbox tray", group: "Files & documents", story: "Letter lifts and drops into the tray", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(WALL, { base: C.accent, shade: C.accentShade }, 0)}
  <g data-part="letter"><rect x="12.5" y="14" width="23" height="23" rx="2" fill="${C.light}"/>
    <path d="M14 16 L24 23.5 L34 16" fill="none" stroke="${C.shade}" stroke-opacity=".45" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></g>
  ${solid(FRONT, C, 1.5)}
</svg>`,
  glyph: `
  <path class="t2" d="${WALL}"/>
  <g data-part="letter"><rect class="gap" x="12.5" y="14" width="23" height="23" rx="2"/><rect x="12.5" y="14" width="23" height="23" rx="2"/>
    <path class="ko" d="M15 16 H33 L24 22.8 Z"/></g>
  <path class="gap" d="${FRONT}"/><path d="${FRONT}"/>`,
  line: `
  <path class="s ac" d="${WALL}"/>
  <g data-part="letter"><rect class="s lt" x="12.5" y="14" width="23" height="23" rx="2"/><path d="M14 16 L24 23.5 L34 16"/></g>
  <path class="s" d="${FRONT}"/>`,
  parts: { letter: null },
  motion: [{ verb: "slide", part: "letter", by: [0, -7], hold: 260, material: "none", sfx: "rustle" }],
  pen: { 1: [6.8, 6.4], 3: [20.6, 7.4] },
};
