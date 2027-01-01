import { solid, gloss } from "./kit.js";
const C = { base: "#46C36B", shade: "#2E9A50", light: "#FFF4DD", hole: "#5B6BB5", lamp: "#FFD84D" };
// A grassy hill with a stone arch portal and a dark opening. A train's face appears in the dark and rushes out.
const HILL = "M4 42 V31 C4 17 13 8 24 8 C35 8 44 17 44 31 V42 Z";
const ARCH = "M11.5 42 V30 A12.5 12.5 0 0 1 36.5 30 V42 Z";
const HOLE = "M16.5 42 V30 A7.5 7.5 0 0 1 31.5 30 V42 Z";
const TRAIN = "M19.5 41 V31 A4.5 4.5 0 0 1 24 26.5 A4.5 4.5 0 0 1 28.5 31 V41 Z";
export default {
  name: "tunnel", label: "Tunnel", group: "Maps & places", story: "A train lights up and rushes out", color: C.base, accent: C.hole,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(HILL, C, 1.4)}
  <path class="dt" d="M10 22 C12 18 15 15.5 18 14.5" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="2" stroke-linecap="round"/>
  <path d="${ARCH}" fill="${C.light}"/>
  <path class="dt" d="M14 30 H16.5 M31.5 30 H34" stroke="${C.shade}" stroke-opacity=".5" stroke-width="1.4"/>
  <path d="${HOLE}" fill="${C.hole}"/>
  <g data-part="train" opacity="0"><path d="${TRAIN}" fill="${C.base}"/>
    <rect x="21" y="29" width="6" height="4" rx="1.5" fill="${C.light}"/>
    <circle cx="21.8" cy="37.5" r="1.3" fill="${C.lamp}"/><circle cx="26.2" cy="37.5" r="1.3" fill="${C.lamp}"/></g>
</svg>`,
  glyph: `
  <path d="${HILL}"/>
  <path class="ko" d="M14 42 V30 A10 10 0 0 1 34 30 V42 Z"/>
  <path d="${HOLE}"/>
  <g data-part="train" opacity="0"><path class="gap" d="${TRAIN}"/><path d="${TRAIN}"/><rect class="ko" x="21" y="29" width="6" height="3.5" rx="1.5"/></g>`,
  line: `
  <path class="s" d="${HILL}"/>
  <path class="s lt" d="${ARCH}"/>
  <path class="s ac" d="${HOLE}"/>
  <g data-part="train" opacity="0"><path class="s" d="${TRAIN}"/><circle class="dot" cx="21.8" cy="37.5" r="1"/><circle class="dot" cx="26.2" cy="37.5" r="1"/></g>`,
  glass: { filled: true },
  parts: { train: null },
  motion: [
    { verb: "light", glow: "train", hold: 700, tone: "none", sfx: "train" },
    { verb: "slide", part: "train", by: [0, 1.5], grow: 1.35, hold: 300, material: "none", delay: 250 },
  ],
  pen: { 0: [59.6, 7.4] },
};
