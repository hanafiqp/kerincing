import { solid, gloss } from "./kit.js";
const C = { base: "#7C6CF2", shade: "#5A49D1", light: "#E4E0FF", glow: "#FFB547" };
// Tall standing lamp: drum shade on a pole with a round foot. The pull chain hangs from the shade's
// right side; a tug clicks it, the shade glows amber and a pool of light lands on the floor.
const SHADE = "M18.5 4 H29.5 A1.5 1.5 0 0 1 30.9 5 L35.2 15.4 A1.5 1.5 0 0 1 33.8 17.5 H14.2 A1.5 1.5 0 0 1 12.8 15.4 L17.1 5 A1.5 1.5 0 0 1 18.5 4 Z";
const INNER = "M19.6 7 H28.4 L31.4 14.5 H16.6 Z";
const POLE = "M21.5 16 H26.5 V40 H21.5 Z";
const FOOT = "M16 38.5 H32 A3.5 3.5 0 0 1 35.5 42 A1.5 1.5 0 0 1 34 43.5 H14 A1.5 1.5 0 0 1 12.5 42 A3.5 3.5 0 0 1 16 38.5 Z";
const POOL = "M8 43.5 A16 2.6 0 0 1 40 43.5 A16 2.6 0 0 1 8 43.5 Z";
export default {
  name: "floor-lamp", label: "Floor lamp", group: "Home & furniture", story: "Chain is tugged, shade glows amber", color: C.base, glowColor: C.glow,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="pool" d="${POOL}" fill="${C.glow}" opacity="0"/>
  <path d="${POLE}" fill="${C.shade}"/>${solid(FOOT, C, 1)}
  <g data-part="chain"><rect x="30.2" y="16" width="1.6" height="7" rx=".8" fill="${C.shade}"/><circle cx="31" cy="24" r="1.8" fill="${C.shade}"/></g>
  ${solid(SHADE, C, 1.2)}${gloss(19.5, 6.8, 7)}
  <path data-part="shadeGlow" d="${INNER}" fill="${C.glow}" opacity="0"/>
</svg>`,
  glyph: `
  <path data-part="pool" class="lit" d="${POOL}" opacity="0"/>
  <path d="${POLE}"/><path d="${FOOT}"/>
  <g data-part="chain"><rect x="30.2" y="16" width="1.6" height="7" rx=".8"/><circle cx="31" cy="24" r="2"/></g>
  <path d="${SHADE}"/>
  <path data-part="shadeGlow" class="lit" d="${INNER}" opacity="0"/>`,
  line: `
  <path data-part="pool" class="lit" d="${POOL}" opacity="0"/>
  <path class="s" d="${POLE}"/><path class="s" d="${FOOT}"/>
  <g data-part="chain"><path d="M31 17 V22.5"/><circle class="dot" cx="31" cy="24" r="1.6"/></g>
  <path class="s" d="${SHADE}"/>
  <path data-part="shadeGlow" class="lit" d="${INNER}" opacity="0"/>`,
  parts: { pool: null, chain: null, shadeGlow: null },
  motion: [
    { verb: "slide", part: "chain", by: [0, 3], hold: 70, material: "switch" },
    { verb: "light", glow: ["shadeGlow", "pool"], hold: 900, tone: "none", delay: 120 },
  ],
  pen: { 1: "M24 17.3 L24 38.7", 2: "M13.8 41.05 L34.2 41.05", 5: [14, 5.6] },
};
