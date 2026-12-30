import { solid } from "./kit.js";
const C = { base: "#E8613C", shade: "#B9431F", light: "#FFDCCF", flame: "#FFC53D", flameShade: "#F08A1C", core: "#FFF1B8" };
// A firewall: a brick wall with fire burning along its top.
// The flames flare up three times and crackle.
const WALL = "M8 23 H40 A3 3 0 0 1 43 26 V40 A3 3 0 0 1 40 43 H8 A3 3 0 0 1 5 40 V26 A3 3 0 0 1 8 23 Z";
const FLAME = "M24 4 C27.5 9 32.5 11 33 17.5 C34.5 15.5 36 14 37 11.5 C39.6 16 40 21 38 25 H10 C8 21 8.4 16 11 12.5 C12.4 14.4 13.6 15.4 15.2 16.2 C15.2 11 20 9 24 4 Z";
const CORE = "M24 13 C26.5 16 29 18 28.5 25 H19.5 C19 19 21.5 16.5 24 13 Z";
const SEAMS = "M5.5 30 H42.5 M5.5 36.5 H42.5 M17 23.5 V30 M31 23.5 V30 M24 30 V36.5 M17 36.5 V42.5 M31 36.5 V42.5";
export default {
  name: "firewall", label: "Firewall", group: "Security", story: "Flames flare up along the wall", color: C.base, accent: C.flame,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="flame"><path d="${FLAME}" fill="${C.flameShade}"/><path d="${FLAME}" fill="${C.flame}" transform="translate(24 25) scale(.88) translate(-24 -25)"/>
    <path d="${CORE}" fill="${C.core}"/></g>
  ${solid(WALL, C, 1.6)}
  <path d="${SEAMS}" fill="none" stroke="${C.light}" stroke-width="1.8" stroke-linecap="round" opacity=".75"/>
</svg>`,
  glyph: `
  <g data-part="flame"><path d="${FLAME}"/><path class="ko" d="${CORE}"/></g>
  <path class="gap" d="${WALL}"/><path d="${WALL}"/>
  <path class="ko" d="M8 29.2 H40 V31 H8 Z M8 35.7 H40 V37.5 H8 Z M23.1 31 H24.9 V35.7 H23.1 Z"/>`,
  line: `
  <g data-part="flame"><path class="s ac" d="${FLAME}"/><path class="s lt" d="${CORE}"/></g>
  <path class="s" d="${WALL}"/>
  <path d="M5.5 33 H42.5 M17 23.5 V33 M31 33 V42.5"/>`,
  parts: { flame: null },
  motion: [{ verb: "pop", sfx: "fire", part: "flame", scale: 1.16, beats: 3, gap: 30, origin: "50% 100%" }],
  pen: { 0: [6.2, 7], 2: [72.2, 7.4] },
};
