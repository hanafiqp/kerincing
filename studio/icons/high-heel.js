import { solid } from "./kit.js";
const C = { base: "#F0354B", shade: "#B71D31", light: "#FFE3DC", accent: "#FFC94D" };
// Court shoe from the side, toe to the right, on a slim heel.
const SHOE = "M5.6 8.6 C6.4 7 8.6 6.8 9.6 8.4 C14.6 16.6 21.4 23.6 28.6 27 C33 31.6 39.4 32.6 42.6 36 C45.2 38.8 44 42 40.6 42 H31.6 C24.4 42 19.6 34.4 14.6 29.4 C13.9 33.2 13.6 37 13.4 40.6 A1.5 1.5 0 0 1 11.9 42 H8.5 A1.5 1.5 0 0 1 7 40.5 C7 31.6 4 22.6 4 14.6 C4 12 4.6 10.2 5.6 8.6 Z";
const INSIDE = "M7.6 7.4 C8.4 7.3 9.2 7.7 9.6 8.4 C14.6 16.6 21.4 23.6 28.6 27 C21 27.6 11.4 20 7.6 7.4 Z";
// Two-loop bow sitting on the vamp, tilted with the slope.
const BOW = "M0 0 C-3.8 .4 -7.4 -1.4 -7.2 -4.4 C-7 -7.4 -2.8 -7 0 -1.8 C1.8 -7.4 6.4 -8.8 7.4 -6 C8.2 -3 4.2 0 0 0 Z";
const bow = (x) => `<g transform="translate(32.4 29) rotate(30)"><path ${x} d="${BOW}"/></g>`;
export default {
  name: "high-heel", label: "High heel", group: "Clothing", story: "Heel lifts and taps: click, click", color: C.base, accent: C.accent,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="shoe">${solid(SHOE, C, 1.2)}
    <path d="${INSIDE}" fill="${C.light}"/>
    <path class="hl" d="M34 34.4 C36.6 35.2 38.8 36 40.2 37.4" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.8" stroke-linecap="round"/>
    ${bow(`fill="${C.accent}"`)}<circle cx="32.8" cy="28.2" r="1.9" fill="#D99A1A"/></g>
</svg>`,
  glyph: `
  <g data-part="shoe"><path d="${SHOE}"/>${bow(`class="gap"`)}${bow("")}</g>`,
  line: `
  <g data-part="shoe"><path class="s" d="${SHOE}"/>${bow(`class="s ac"`)}</g>`,
  parts: { shoe: null },
  motion: [
    { verb: "open", part: "shoe", hinge: [41, 42], angle: 13, hold: 40, sfx: "click", sfxAt: 400 },
    { verb: "open", part: "shoe", hinge: [41, 42], angle: 13, hold: 40, sfx: "click", sfxAt: 400, delay: 640 },
  ],
  pen: { 0: [22.4, 7.4], 1: "M5.94 -5.94 L.12 -.3 L-5.91 -4.61" },
};
