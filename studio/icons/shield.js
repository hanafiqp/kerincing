import { solid } from "./kit.js";
const C = { base: "#5865F2", shade: "#3B47C9", light: "#E3E6FF", glint: "#FFFFFF" };
// A heater shield, split down the middle in two colors (heraldic "per pale").
// It takes a hit: it jolts back with a metal clink, then a glint runs across it.
const SHIELD = "M24 4.5 C29 6.6 33.8 8 37.9 8.5 A2.6 2.6 0 0 1 40.2 11.1 V22 C40.2 32 33.6 39.6 24 44 C14.4 39.6 7.8 32 7.8 22 V11.1 A2.6 2.6 0 0 1 10.1 8.5 C14.2 8 19 6.6 24 4.5 Z";
const RIGHT = "M24 4.5 C29 6.6 33.8 8 37.9 8.5 A2.6 2.6 0 0 1 40.2 11.1 V22 C40.2 32 33.6 39.6 24 44 Z";
const GLINT = "M13.5 12 H18.5 L12.5 27 H10.8 V17 Z";
export default {
  name: "shield", label: "Shield", group: "Security", story: "Shield takes a hit, clinks, glints", color: C.base, glowColor: C.glint,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="shield">${solid(SHIELD, C, 1.8)}
    <path d="${RIGHT}" fill="${C.light}"/>
    <path class="dt" d="M24 8 V40" stroke="${C.shade}" stroke-width="1.6" opacity=".5"/>
    <path data-part="glint" d="${GLINT}" fill="${C.glint}" opacity="0"/></g>
</svg>`,
  glyph: `
  <g data-part="shield"><path d="${SHIELD}"/><path class="t2" d="${RIGHT}"/>
    <path data-part="glint" class="lit" d="${GLINT}" opacity="0"/></g>`,
  line: `
  <g data-part="shield"><path class="s" d="${SHIELD}"/><path class="s lt" d="${RIGHT}"/>
    <path data-part="glint" class="lit" d="${GLINT}" opacity="0"/></g>`,
  parts: { shield: null, glint: "shield" },
  motion: [
    { verb: "press", sfx: "clink", part: "shield", depth: 2.5 },
    { verb: "light", glow: "glint", hold: 250, tone: "none", delay: 180 },
  ],
  pen: { 0: [103.4, 7.4] },
};
