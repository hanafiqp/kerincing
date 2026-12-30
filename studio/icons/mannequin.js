import { solid, gloss } from "./kit.js";
const C = { base: "#FF7A6B", shade: "#D9564A", light: "#FFE2DC", tape: "#FFD34D", wood: "#C98B5E", woodShade: "#9A6440" };
// Tailor's dress form on a pole and tripod. Front: a measuring tape round the neck. Back: a centre seam.
const TORSO = "M21 8.5 H27 V10 C31 10 35 11 35.5 14 C36 18 33 20 31.5 23.5 C33.5 26 34.5 28.5 34.5 31 A2 2 0 0 1 32.5 33 H15.5 A2 2 0 0 1 13.5 31 C13.5 28.5 14.5 26 16.5 23.5 C15 20 12 18 12.5 14 C13 11 17 10 21 10 Z";
const KNOB = "M24 3.6 A2.9 2.9 0 1 1 24 9.4 A2.9 2.9 0 1 1 24 3.6 Z";
const BASE = "M24 38.5 L33.4 42.6 A1 1 0 0 1 33 44.5 H15 A1 1 0 0 1 14.6 42.6 Z";
const TAPE = "M19.2 10.4 L21.4 10.4 L20.6 22 L18.4 22 Z M26.6 10.4 L28.8 10.4 L29.6 22 L27.4 22 Z";
export default {
  name: "mannequin", label: "Mannequin", group: "Shopping", story: "Dress form turns to show its back", color: C.base, accent: C.wood,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <rect x="22.5" y="32" width="3" height="8" fill="${C.woodShade}"/>
  <path d="${BASE}" fill="${C.wood}"/>
  <path d="${KNOB}" fill="${C.wood}"/>
  <g data-part="front">${solid(TORSO, C, 1.4)}
    <path d="${TAPE}" fill="${C.tape}"/>
    <path class="dt" d="M18.6 13 h2.4 M18.5 16 h2.3 M18.4 19 h2.2 M27 13 h2.4 M27.2 16 h2.3 M27.4 19 h2.2" stroke="${C.wood}" stroke-width=".7"/>
    ${gloss(15, 13, 1.6).replace('height="1.6"', 'height="7"')}</g>
  <g data-part="back" opacity="0">${solid(TORSO, C, 1.4)}
    <rect x="23.1" y="11" width="1.8" height="21" rx=".9" fill="${C.shade}"/></g>
</svg>`,
  glyph: `
  <rect x="22.5" y="32" width="3" height="8"/><path d="${BASE}"/><path d="${KNOB}"/>
  <g data-part="front"><path class="gap" d="${TORSO}"/><path d="${TORSO}"/><path class="ko" d="${TAPE}"/></g>
  <g data-part="back" opacity="0"><path class="gap" d="${TORSO}"/><path d="${TORSO}"/><rect class="ko" x="22.8" y="12" width="2.4" height="19" rx="1.2"/></g>`,
  line: `
  <path d="M24 33 V39"/><path class="s ac" d="${BASE}"/><path class="s ac" d="${KNOB}"/>
  <g data-part="front"><path class="s" d="${TORSO}"/><path d="M20.3 11 L19.6 21.5 M27.7 11 L28.4 21.5"/></g>
  <g data-part="back" opacity="0"><path class="s" d="${TORSO}"/><path d="M24 12 V31"/></g>`,
  parts: { front: null, back: null },
  motion: [{ verb: "open", sfx: "swoosh", part: "front", hinge: [24, 20], mode: "fold", axis: "x", fold: -1, back: "back", hold: 520, material: "soft" }],
  pen: { 3: [17, 6.5] },
};
