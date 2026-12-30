import { solid, gloss } from "./kit.js";
const C = { base: "#4FA8FF", shade: "#2F82D9", light: "#D6ECFF", beak: "#FFB020", beakShade: "#DB8A00" };
// Songbird, side view facing right: one plump body with a round head and a fan tail, a wing on its side, standing on two thin legs.
const BODY = "M37 15 A7.5 7.5 0 0 0 23 12.5 C21 16 18 18 13 19 L5.5 17.6 Q3.6 17.4 4.6 19 L10 25 C10 33 16 37 24 37 C32 37 37 32 37 24 Z";
const BEAK = "M36 12.8 L42.6 15.6 Q43.6 16.1 42.6 16.6 L36 19.4 Z";
const WING = "M13.5 24 C17.5 20.5 27 20.5 30 25 C28 31 19.5 32 13.5 24 Z";
const LEGS = "M20.5 35 H23.1 V42.5 H20.5 Z M26 35 H28.6 V42.5 H26 Z";
export default {
  name: "bird", label: "Bird", group: "Animals", story: "Bird rocks, flicks its wing, chirps", color: C.base, accent: C.beak,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${LEGS}" fill="${C.beakShade}"/>
  <path class="dt" d="M18.5 42.2 H24.5 M24 42.2 H30" stroke="${C.beakShade}" stroke-width="1.8" stroke-linecap="round"/>
  <g data-part="bird">${solid(BODY, C, 1.4)}
    <path class="dt" d="M19.5 33 C24 36 31 35 35 30 C34 34 29.5 37 24 37 C21.5 37 20.5 35 19.5 33 Z" fill="${C.light}"/>
    ${solid(BEAK, { base: C.beak, shade: C.beakShade }, 0.8)}
    <circle cx="31" cy="14" r="1.7" fill="#22304A"/><circle class="dt" cx="31.5" cy="13.5" r=".5" fill="#fff"/>
    <g data-part="wing"><path d="${WING}" fill="${C.shade}"/></g>
    ${gloss(25, 10, 4)}</g>
</svg>`,
  glyph: `
  <path d="${LEGS}"/>
  <g data-part="bird"><path class="gap" d="${BODY}"/><path d="${BODY}"/><path d="${BEAK}"/>
    <circle class="ko" cx="31" cy="14" r="1.7"/>
    <g data-part="wing"><path class="gap" d="${WING}"/><path d="${WING}"/></g></g>`,
  line: `
  <path d="M21.8 36 V42.5 M27.3 36 V42.5"/>
  <g data-part="bird"><path class="s" d="${BODY}"/><path class="s ac" d="${BEAK}"/>
    <circle class="dot" cx="31" cy="14" r="1.2"/>
    <g data-part="wing"><path class="s" d="${WING}"/></g></g>`,
  parts: { bird: null, wing: "bird" },
  face: { part: "bird", x: 30, y: 14.5, s: 0.7 },
  motion: [
    { verb: "ring", part: "bird", pivot: [24, 37], style: "swing", amp: 7, cycles: 2, tone: "none", sfx: "none" },
    { verb: "open", sfx: "chirp", part: "wing", hinge: [29, 24], angle: 30, hold: 120, material: "soft" },
  ],
  pen: { 1: [17.6, 7], 4: "M28.35 24.07 L23.19 25.67 L14.91 23.71" },
};
