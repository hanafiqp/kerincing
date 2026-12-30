import { solid, gloss } from "./kit.js";
const C = { base: "#4A6CF0", shade: "#3450C8", light: "#FFF3DC", beak: "#FFA53D", beakShade: "#E0801A" };
// Penguin seen from the front: an egg body, a pale heart-shaped face and belly, short flippers, an orange beak and feet.
const mirror = (d) => d.replace(/(-?\d*\.?\d+) (-?\d*\.?\d+)/g, (_, x, y) => `${+(48 - x).toFixed(2)} ${y}`);
const BODY = "M24 5 C33 5 37 13 37 24 C37 35 33 41 24 41 C15 41 11 35 11 24 C11 13 15 5 24 5 Z";
const BELLY = "M24 13 C20 9.5 15 11 15.5 17 C14.5 21 15 28 16 32 C17.5 37 20.5 39 24 39 C27.5 39 30.5 37 32 32 C33 28 33.5 21 32.5 17 C33 11 28 9.5 24 13 Z";
const FLIP_L = "M12.5 19 C8 22 5 28 6 31.5 C7 33.5 10.5 31 12.5 27 Z";
const FLIP_R = mirror(FLIP_L);
const BEAK = "M21.5 20.5 H26.5 L24 24.5 Z";
const FEET = "M15.5 39.5 H22.5 A2 2 0 0 1 22.5 43.5 H15.5 A2 2 0 0 1 15.5 39.5 Z M25.5 39.5 H32.5 A2 2 0 0 1 32.5 43.5 H25.5 A2 2 0 0 1 25.5 39.5 Z";
export default {
  name: "penguin", label: "Penguin", group: "Animals", story: "Penguin waddles, flaps, squawks", color: C.base, accent: C.beak,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${FEET}" fill="${C.beak}"/>
  <g data-part="penguin">
    <g data-part="flipL">${solid(FLIP_L, C, 1)}</g><g data-part="flipR">${solid(FLIP_R, C, 1)}</g>
    ${solid(BODY, C, 1.4)}
    <path d="${BELLY}" fill="${C.light}"/>
    <circle cx="20" cy="17.5" r="1.6" fill="#1F2A4A"/><circle cx="28" cy="17.5" r="1.6" fill="#1F2A4A"/>
    <circle class="dt" cx="17.8" cy="21.5" r="1.4" fill="#FF8FA3" opacity=".5"/><circle class="dt" cx="30.2" cy="21.5" r="1.4" fill="#FF8FA3" opacity=".5"/>
    ${solid(BEAK, { base: C.beak, shade: C.beakShade }, 0.8)}
    ${gloss(17, 8, 5)}</g>
</svg>`,
  glyph: `
  <path d="${FEET}"/>
  <g data-part="penguin">
    <g data-part="flipL"><path d="${FLIP_L}"/></g><g data-part="flipR"><path d="${FLIP_R}"/></g>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <path class="ko" d="${BELLY}"/>
    <circle cx="20" cy="17.5" r="1.7"/><circle cx="28" cy="17.5" r="1.7"/><path d="${BEAK}"/></g>`,
  line: `
  <path class="s ac" d="${FEET}"/>
  <g data-part="penguin">
    <g data-part="flipL"><path class="s" d="${FLIP_L}"/></g><g data-part="flipR"><path class="s" d="${FLIP_R}"/></g>
    <path class="s" d="${BODY}"/><path class="s lt" d="${BELLY}"/>
    <circle class="dot" cx="20" cy="17.5" r="1.2"/><circle class="dot" cx="28" cy="17.5" r="1.2"/>
    <path class="s ac" d="${BEAK}"/></g>`,
  parts: { penguin: null, flipL: "penguin", flipR: "penguin" },
  face: { part: "penguin", x: 24, y: 17.5, s: 0.9 },
  motion: [
    { verb: "ring", sfx: "squeak", part: "penguin", pivot: [24, 40], style: "swing", amp: 8, cycles: 2 },
    { verb: "open", sfx: "none", part: "flipL", hinge: [12.5, 20], angle: 28, hold: 200, material: "soft" },
    { verb: "open", sfx: "none", part: "flipR", hinge: [35.5, 20], angle: -28, hold: 200, material: "soft" },
  ],
  pen: { 0: "M23.19 41.5 L14.81 41.5 M33.19 41.5 L24.81 41.5", 3: [0.8, 7] },
};
