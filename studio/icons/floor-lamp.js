import { solid, gloss } from "./kit.js";
const C = { base: "#7C6CF2", shade: "#5A49D1", light: "#E4E0FF", glow: "#FFB547" };
// Tall standing lamp: drum shade on a pole with a round foot. The pull chain hangs from the shade's
// right side; a tug clicks it, the shade glows amber and a pool of light lands on the floor.
const SHADE = "M15 4 H33 A1.5 1.5 0 0 1 34.4 5 L39.4 18.5 A1.5 1.5 0 0 1 38 20.5 H10 A1.5 1.5 0 0 1 8.6 18.5 L13.6 5 A1.5 1.5 0 0 1 15 4 Z";
const INNER = "M16.5 7.5 H31.5 L35 17 H13 Z";
const POLE = "M22 19 H26 V40 H22 Z";
const FOOT = "M16 38.5 H32 A3.5 3.5 0 0 1 35.5 42 A1.5 1.5 0 0 1 34 43.5 H14 A1.5 1.5 0 0 1 12.5 42 A3.5 3.5 0 0 1 16 38.5 Z";
const POOL = "M8 43.5 A16 2.6 0 0 1 40 43.5 A16 2.6 0 0 1 8 43.5 Z";
export default {
  name: "floor-lamp", label: "Floor lamp", group: "Home & furniture", story: "Chain is tugged, shade glows amber", color: C.base, glowColor: C.glow,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="pool" d="${POOL}" fill="${C.glow}" opacity="0"/>
  <path d="${POLE}" fill="${C.shade}"/>${solid(FOOT, C, 1)}
  <g data-part="chain"><rect x="31" y="18" width="1.6" height="6.5" rx=".8" fill="${C.shade}"/><circle cx="31.8" cy="25.6" r="1.8" fill="${C.shade}"/></g>
  ${solid(SHADE, C, 1.2)}${gloss(17, 7.6, 8)}
  <path data-part="shadeGlow" d="${INNER}" fill="${C.glow}" opacity="0"/>
</svg>`,
  glyph: `
  <path data-part="pool" class="lit" d="${POOL}" opacity="0"/>
  <path d="${POLE}"/><path d="${FOOT}"/>
  <g data-part="chain"><rect x="31" y="18" width="1.6" height="6.5" rx=".8"/><circle cx="31.8" cy="25.6" r="2"/></g>
  <path d="${SHADE}"/>
  <path data-part="shadeGlow" class="lit" d="${INNER}" opacity="0"/>`,
  line: `
  <path data-part="pool" class="lit" d="${POOL}" opacity="0"/>
  <path class="s" d="${POLE}"/><path class="s" d="${FOOT}"/>
  <g data-part="chain"><path d="M31.8 19.5 V24"/><circle class="dot" cx="31.8" cy="25.6" r="1.6"/></g>
  <path class="s" d="${SHADE}"/>
  <path data-part="shadeGlow" class="lit" d="${INNER}" opacity="0"/>`,
  parts: { pool: null, chain: null, shadeGlow: null },
  motion: [
    { verb: "slide", part: "chain", by: [0, 3], hold: 70, material: "switch" },
    { verb: "light", glow: ["shadeGlow", "pool"], hold: 900, tone: "none", delay: 120 },
  ],
};
