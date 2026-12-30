import { solid } from "./kit.js";
const C = { base: "#16BFD0", shade: "#0B8C9B", light: "#FFF3DE", accent: "#FF7E6B" };
// One-piece swimsuit, front view. The straps stretch up from the bodice and snap back.
const BODY = "M11.6 16.4 C16.6 21 31.4 21 36.4 16.4 C38.2 21.4 35 25 34.6 28 C34.2 31.4 37.6 33.4 39.4 36.6 C33.6 36.8 29.2 39.4 28 42.4 A1.4 1.4 0 0 1 26.8 43.2 H21.2 A1.4 1.4 0 0 1 20 42.4 C18.8 39.4 14.4 36.8 8.6 36.6 C10.4 33.4 13.8 31.4 13.4 28 C13 25 9.8 21.4 11.6 16.4 Z";
const STRAP_L = "M11.4 19 C12 14.4 12.6 10.6 13.2 8.4 A1.6 1.6 0 0 1 14.8 7.2 H17.4 A1.6 1.6 0 0 1 19 8.6 L19.8 21 Z";
const STRAP_R = "M36.6 19 C36 14.4 35.4 10.6 34.8 8.4 A1.6 1.6 0 0 0 33.2 7.2 H30.6 A1.6 1.6 0 0 0 29 8.6 L28.2 21 Z";
const BAND = "M13.3 26 C20 28 28 28 34.7 26 L34.5 31 C28 33 20 33 13.5 31 Z";
export default {
  name: "swimsuit", label: "Swimsuit", group: "Clothing", story: "Straps stretch up and snap back", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="straps"><path d="${STRAP_L}" fill="${C.shade}"/><path d="${STRAP_R}" fill="${C.shade}"/></g>
  <g data-part="suit">${solid(BODY, C, 1.2)}
    <path d="${BAND}" fill="${C.accent}"/>
    <path class="hl" d="M15 21.6 C16.6 22.4 18.4 22.9 20.4 23.2" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/></g>
</svg>`,
  glyph: `
  <g data-part="straps"><path d="${STRAP_L}"/><path d="${STRAP_R}"/></g>
  <g data-part="suit"><path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <path class="ko" d="M12 25.6 C20 27.6 28 27.6 36 25.6 V27.6 C28 29.6 20 29.6 12 27.6 Z"/></g>`,
  line: `
  <g data-part="straps"><path class="s" d="${STRAP_L}"/><path class="s" d="${STRAP_R}"/></g>
  <g data-part="suit"><path class="s" d="${BODY}"/><path class="s ac" d="${BAND}"/></g>`,
  parts: { straps: null, suit: null },
  motion: [
    { verb: "open", part: "straps", hinge: [24, 20], mode: "fold", fold: 1.32, hold: 260, sfx: "boing", sfxAt: 590 },
    { verb: "pop", part: "suit", scale: 1.05, tone: "none", delay: 600 },
  ],
  pen: { 2: [50, 7.3], 3: "M33.71 28.95 L28.65 29.49 Q23.86 30 19.07 29.47 L14.28 28.94" },
};
