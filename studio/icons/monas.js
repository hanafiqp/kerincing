import { solid } from "./kit.js";
const C = { base: "#F2B21F", shade: "#C98A06", light: "#FFF6E2", stone: "#F3EEE4", stoneShade: "#CFC6B6", glow: "#FFE27A" };
// Monas, the National Monument in Jakarta: a white obelisk rising from a wide cup-shaped platform
// (the cawan) on a broad base, crowned by the gold-leafed Flame of Independence.
// Fun style: the flame takes the gold body color, the white marble is cream.
const PLINTH = "M6.5 38.5 H41.5 A1.5 1.5 0 0 1 43 40 V41.5 A1.5 1.5 0 0 1 41.5 43 H6.5 A1.5 1.5 0 0 1 5 41.5 V40 A1.5 1.5 0 0 1 6.5 38.5 Z";
const CUP = "M7.5 30.5 H40.5 A1 1 0 0 1 41.3 32 L35.5 38.5 H12.5 L6.7 32 A1 1 0 0 1 7.5 30.5 Z";
const SHAFT = "M20.6 30.5 L22.2 13 H25.8 L27.4 30.5 Z M20.8 13 H27.2 L26.2 10.4 H21.8 Z";
const FLAME = "M24 2.5 C26.6 5 27.8 7.2 27 9 C26.4 10 25.2 10.6 24 10.6 C22.8 10.6 21.6 10 21 9 C20.2 7.2 21.4 5 24 2.5 Z";
const HALO = "M24 0.5 C28.6 4.4 30.4 7.8 29 10.6 C28 12.4 26 13 24 13 C22 13 20 12.4 19 10.6 C17.6 7.8 19.4 4.4 24 0.5 Z";
export default {
  name: "monas", label: "Monas", group: "Indonesia", story: "The gold flame on top glows", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="halo" d="${HALO}" fill="${C.glow}" opacity="0"/>
  ${solid(SHAFT, { base: C.stone, shade: C.stoneShade }, 1)}
  <rect class="dt" x="22.4" y="16" width="1.4" height="13" rx=".7" fill="#fff" opacity=".7"/>
  ${solid(CUP, { base: C.stone, shade: C.stoneShade }, 1.2)}
  <rect class="dt" x="10" y="33.5" width="28" height="1.4" rx=".7" fill="${C.stoneShade}"/>
  ${solid(PLINTH, { base: C.stone, shade: C.stoneShade }, 1.2)}
  ${solid(FLAME, C, 0.8)}
  <path class="dt" d="M24 5.4 C25.2 6.8 25.6 8 24.8 9" fill="none" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round"/>
</svg>`,
  glyph: `
  <path data-part="halo" class="lit" d="${HALO}" opacity="0"/>
  <path d="${SHAFT}"/><path class="gap" d="${CUP}"/><path d="${CUP}"/><path class="gap" d="${PLINTH}"/><path d="${PLINTH}"/>
  <path class="gap" d="${FLAME}"/><path d="${FLAME}"/>`,
  line: `
  <path data-part="halo" class="lit" d="${HALO}" opacity="0"/>
  <path class="s lt" d="${SHAFT}"/><path class="s lt" d="${CUP}"/><path class="s lt" d="${PLINTH}"/><path class="s" d="${FLAME}"/>`,
  parts: { halo: null },
  motion: [{ verb: "light", sfx: "sparkle", glow: "halo", flicker: true, hold: 600 }],
  pen: { 2: [24.8, 6.2], 3: "M6.3 40.75 L41.7 40.75", 4: "M22.57 4.53 L24 7.84 L24.19 7.34" },
};
