import { solid } from "./kit.js";
const C = { base: "#4FA8E8", shade: "#3586C4", light: "#DDEFFC", roof: "#F2685A", bird: "#FFC83D", beak: "#F28C28" };
// A bird house on a pole: box with a round entrance hole under a pointed roof.
// A little bird pokes its head out of the hole and chirps, then ducks back in.
const BOX = "M11.5 21 L24 10.5 L36.5 21 V36 A2 2 0 0 1 34.5 38 H13.5 A2 2 0 0 1 11.5 36 Z";
const ROOF = "M24 4.5 L43 19.8 L40.4 23 L24 10 L7.6 23 L5 19.8 Z";
const POLE = "M22 37 H26 V44 H22 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const HOLE = disc(24, 27.5, 6.5);
// Head and beak in one shape, seen from the side.
const BIRD = "M23 21 C26.5 21 28.8 22.8 29.6 25 L36.8 27.8 L29.6 30.4 C28.6 32.6 26.4 34 23 34 A6.5 6.5 0 0 1 23 21 Z";
const BEAK = "M29.6 25 L36.8 27.8 L29.6 30.4 Z";
export default {
  name: "bird-house", label: "Bird house", group: "Garden", story: "Bird pokes out of the hole and chirps", color: C.base, accent: C.bird,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${POLE}" fill="${C.shade}"/>
  ${solid(BOX, C, 1.4)}
  <path d="${HOLE}" fill="#2B3350"/>
  ${solid(ROOF, { base: C.roof, shade: "#C94A3D" }, 1.2)}
  <g data-part="bird" opacity="0"><path d="${BIRD}" fill="${C.bird}"/><path d="${BEAK}" fill="${C.beak}"/>
    <circle cx="24.5" cy="25.8" r="1.3" fill="#2B3350"/></g>
</svg>`,
  glyph: `
  <path d="${POLE}"/><path d="${BOX}"/><path class="ko" d="${HOLE}"/>
  <path class="gap" d="${ROOF}"/><path d="${ROOF}"/>
  <g data-part="bird" opacity="0"><path class="gap" d="${BIRD}"/><path d="${BIRD}"/><circle class="ko" cx="24.5" cy="25.8" r="1.5"/></g>`,
  line: `
  <path class="s" d="${POLE}"/><path class="s" d="${BOX}"/><path class="s lt" d="${HOLE}"/>
  <path class="s" d="${ROOF}"/>
  <g data-part="bird" opacity="0"><path class="s ac" d="${BIRD}"/><circle class="dot" cx="24.5" cy="25.8" r="1"/></g>`,
  parts: { bird: null },
  motion: [
    { verb: "light", glow: "bird", hold: 650, tone: "none" },
    { verb: "pop", sfx: "chirp", part: "bird", scale: 1.16, origin: "40% 50%", delay: 120 },
  ],
  pen: { 0: "M24 38.3 L24 42.7", 1: [38, 6.5], 3: "M7.3 20.6 L24 7.26 L40.7 20.6" },
};
