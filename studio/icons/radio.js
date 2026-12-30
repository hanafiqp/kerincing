import { solid, gloss } from "./kit.js";
const C = { base: "#F25F5C", shade: "#C63E3B", light: "#FFF3E0", needle: "#F25F5C" };
// Retro table radio: round speaker grille on the left, a tuning window and knob on the right,
// a telescopic antenna. The knob turns through static, then the music comes in and the radio buzzes.
const BODY = "M10 16 H38 A4 4 0 0 1 42 20 V38 A4 4 0 0 1 38 42 H10 A4 4 0 0 1 6 38 V20 A4 4 0 0 1 10 16 Z";
const GRILLE = `cx="17" cy="29" r="7.5"`;
const WINDOW = `x="28" y="21" width="10" height="6.5" rx="1.5"`;
const KNOB = `cx="33" cy="34.5" r="3.6"`;
// One sound wave each side (two lines closer than 3 units would merge).
const WL = "M4 23 Q1 29 4 35", WR = "M44 23 Q47 29 44 35";
export default {
  name: "radio", label: "Radio", group: "Music", story: "Knob tunes through static, music plays", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="waveL" d="${WL}" fill="none" stroke="${C.shade}" stroke-width="2.2" stroke-linecap="round" opacity="0"/>
  <path data-part="waveR" d="${WR}" fill="none" stroke="${C.shade}" stroke-width="2.2" stroke-linecap="round" opacity="0"/>
  <g data-part="radio">
    <path d="M31 16.5 L39.5 5" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/><circle cx="39.5" cy="5" r="1.6" fill="${C.shade}"/>
    ${solid(BODY, C, 1.6)}
    <circle ${GRILLE} fill="${C.light}"/>
    <path d="M12 26.5 H22 M12 31.5 H22" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <rect ${WINDOW} fill="${C.light}"/>
    <path class="dt" d="M30 25.5 V27 M33 25.5 V27 M36 25.5 V27" stroke="${C.shade}" stroke-width=".8"/>
    <rect data-part="needle" x="29.6" y="22" width="1.4" height="4.5" rx=".7" fill="${C.shade}"/>
    <g data-part="knob"><circle ${KNOB} fill="${C.shade}"/><rect x="32.3" y="31.2" width="1.4" height="3.2" rx=".7" fill="${C.light}"/></g>
    ${gloss(10, 17.6, 12)}</g>
</svg>`,
  glyph: `
  <path data-part="waveL" d="M4.6 22.4 Q-0.6 29 4.6 35.6 Q2.2 29 4.6 22.4 Z" opacity="0"/>
  <path data-part="waveR" d="M43.4 22.4 Q48.6 29 43.4 35.6 Q45.8 29 43.4 22.4 Z" opacity="0"/>
  <g data-part="radio">
    <path d="M30.2 16 L38.7 4.5 L40.3 5.5 L31.8 17 Z"/><circle cx="39.5" cy="5" r="1.8"/>
    <path d="${BODY}"/><circle class="ko" ${GRILLE}/>
    <rect x="11.5" y="25.6" width="11" height="1.8" rx=".9"/><rect x="11.5" y="30.6" width="11" height="1.8" rx=".9"/>
    <rect class="ko" ${WINDOW}/>
    <rect data-part="needle" x="29.6" y="22" width="1.6" height="4.5" rx=".8"/>
    <g data-part="knob"><circle class="ko" ${KNOB}/><rect x="32.2" y="31.2" width="1.6" height="3.4" rx=".8"/></g></g>`,
  line: `
  <path data-part="waveL" d="${WL}" opacity="0"/>
  <path data-part="waveR" d="${WR}" opacity="0"/>
  <g data-part="radio">
    <path d="M31 16 L39.5 5"/><circle class="dot" cx="39.5" cy="5" r="1"/>
    <path class="s" d="${BODY}"/>
    <circle class="s lt" ${GRILLE}/><path d="M13 26.5 H21 M13 31.5 H21"/>
    <rect class="s lt" ${WINDOW}/>
    <path data-part="needle" d="M30.5 23.2 V25.3"/>
    <g data-part="knob"><circle class="s" ${KNOB}/><path d="M33 34.5 V32"/></g></g>`,
  parts: { waveL: null, waveR: null, radio: null, needle: "radio", knob: "radio" },
  motion: [
    { verb: "spin", sfx: "sizzle", part: "knob", pivot: [33, 34.5], style: "tick", step: 50, steps: 2 },
    { verb: "slide", part: "needle", by: [5, 0], hold: 120, material: "none" },
    { verb: "ring", sfx: "music", part: "radio", pivot: [24, 42], style: "rattle", amp: 1.5, waves: ["waveL", "waveR"], tone: "none", delay: 800 },
  ],
  pen: { 4: [35.6, 7.4] },
};
