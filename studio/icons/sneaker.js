import { solid } from "./kit.js";
const C = { base: "#2FC08A", shade: "#1C8F64", light: "#FFF6E3", lightShade: "#DFD0B0" };
// Low-top trainer, toe to the right, on a thick rubber sole.
const UPPER = "M7 12.6 C10 17 15.6 16.4 18 12 A2.2 2.2 0 0 1 21.6 11.5 L30.4 20.6 C32.4 22.6 35.6 22.8 38.6 24 C42.2 25.4 43.5 28.6 43.5 34 H5 V13.4 A1.1 1.1 0 0 1 7 12.6 Z";
const SOLE = "M6 32.5 H42 A2 2 0 0 1 44 34.5 V35.5 A4.5 4.5 0 0 1 39.5 40 H8.5 A4.5 4.5 0 0 1 4 35.5 V34.5 A2 2 0 0 1 6 32.5 Z";
const TOE = "M33.5 32.5 C33.5 28.5 35.6 25.6 39.2 24.3 C42.4 25.8 43.5 28.4 43.5 32.5 Z";
const LOOPS = "M22.5 13 C18.5 13.5 14.6 11.4 14.8 8.2 C15 5 19.6 5.4 22.5 11 C24.4 5 29.4 3.6 30.4 6.6 C31.4 9.8 27 13 22.5 13 Z";
export default {
  name: "sneaker", label: "Sneaker", group: "Clothing", story: "Lace bow tugs tight, sole squeaks", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="shoe">
    <path d="${UPPER}" fill="${C.base}"/>
    <path class="dt" d="M5 20 C10 21 12 26 12 32.5 H5 Z" fill="${C.shade}"/>
    <path d="${TOE}" fill="${C.light}"/>
    <path d="M24.8 16.6 L20.8 20.6 M29.2 21.2 L25.2 25.2" fill="none" stroke="${C.light}" stroke-width="2.6" stroke-linecap="round"/>
    ${solid(SOLE, { base: C.light, shade: C.lightShade }, 1.4)}
    <rect class="dt" x="8" y="35.4" width="32" height="1.6" rx=".8" fill="${C.shade}"/>
    <g data-part="bow"><path d="${LOOPS}" fill="${C.light}"/><circle cx="22.5" cy="12" r="2.2" fill="${C.lightShade}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="shoe">
    <path d="${UPPER}"/>
    <path class="ko" d="M23.9 15.7 L25.7 17.5 L21.7 21.5 L19.9 19.7 Z M28.3 20.3 L30.1 22.1 L26.1 26.1 L24.3 24.3 Z"/>
    <path class="gap" d="${SOLE}"/><path d="${SOLE}"/>
    <g data-part="bow"><path class="gap" d="${LOOPS}"/><path d="${LOOPS}"/></g></g>`,
  line: `
  <g data-part="shoe">
    <path class="s" d="${UPPER}"/><path class="s lt" d="${TOE}"/>
    <path d="M27.4 19 L23.4 23"/>
    <path class="s lt" d="${SOLE}"/>
    <g data-part="bow"><path class="s lt" d="${LOOPS}"/></g></g>`,
  parts: { shoe: null, bow: "shoe" },
  motion: [
    { verb: "pop", part: "bow", scale: 1.35, origin: "50% 100%", tone: "none", sfx: "rustle" },
    { verb: "open", part: "shoe", hinge: [40, 40], angle: 14, hold: 120, material: "soft", sfx: "squeak", sfxAt: 440, delay: 320 },
  ],
  pen: { 0: [101, 7.4], 3: "M42.7 36.23 L5.3 36.23", 4: "M28.98 6.65 L22.45 12.65 L16.15 7.86" },
};
