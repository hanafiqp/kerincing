import { solid, gloss } from "./kit.js";
const C = { base: "#FF6FA3", shade: "#D9477F", light: "#FFDCEA" };
const F = { base: "#FFF4E2", shade: "#EBD3AE" }; // vanilla frosting
const CHERRY = { base: "#FF4D5E", shade: "#D12F40" };
// Pleated paper cup, a three-tier swirl of frosting, a cherry on top.
const WRAP = "M10 26 H38 L35.2 41 A2.5 2.5 0 0 1 32.7 43 H15.3 A2.5 2.5 0 0 1 12.8 41 Z";
const FROST = "M8 26 C8 22 10 20.5 13 20.5 C12.5 16.5 15 14.5 18 14.5 C18 10.5 21 8.5 24 8.5 C27 8.5 30 10.5 30 14.5 C33 14.5 35.5 16.5 35 20.5 C38 20.5 40 22 40 26 Z";
const disc = (cx, cy, r) => `M${cx - r} ${cy} A${r} ${r} 0 1 0 ${cx + r} ${cy} A${r} ${r} 0 1 0 ${cx - r} ${cy} Z`;
const BERRY = disc(24, 7.2, 3.2);
const PLEATS = "M19.3 29 L20.1 40 M28.7 29 L27.9 40";
export default {
  name: "cupcake", label: "Cupcake", group: "Food", story: "Frosting puffs up, the cherry pops", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(WRAP, C, 1.4)}
  <path d="${PLEATS}" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round"/>
  <path class="dt" d="M15 29 L16 40 M24 29 V40 M33 29 L32 40" fill="none" stroke="${C.light}" stroke-width="1.6" stroke-linecap="round" opacity=".7"/>
  <g data-part="frost">${solid(FROST, F, 1.2)}
    <path class="dt" d="M13.5 20.5 Q24 23 34.5 20.5 M18 14.5 Q24 16.5 30 14.5" fill="none" stroke="${F.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <g data-part="cherry">${solid(BERRY, CHERRY, 1)}<circle class="hl" cx="22.8" cy="6" r=".9" fill="#fff" opacity=".7"/></g></g>
</svg>`,
  glyph: `
  <path d="${WRAP}"/>
  <path class="ko" d="M18.6 29 H20 L20.8 40 H19.4 Z M28 29 H29.4 L28.6 40 H27.2 Z"/>
  <g data-part="frost"><path class="gap" d="${FROST}"/><path d="${FROST}"/>
    <path class="ko dt" d="M13.5 20 Q24 22.5 34.5 20 L34.5 21.6 Q24 24.1 13.5 21.6 Z"/>
    <g data-part="cherry"><path class="gap" d="${BERRY}"/><path d="${BERRY}"/></g></g>`,
  line: `
  <path class="s" d="${WRAP}"/>
  <path d="${PLEATS}"/>
  <g data-part="frost"><path class="s lt" d="${FROST}"/><path d="M13.5 20.5 Q24 23 34.5 20.5"/>
    <g data-part="cherry"><path class="s" d="${BERRY}"/></g></g>`,
  parts: { frost: null, cherry: "frost" },
  motion: [
    { verb: "pop", part: "frost", origin: "50% 100%", scale: 1.12, tone: "none" },
    { verb: "pop", sfx: "sparkle", part: "cherry", scale: 1.45, delay: 220 },
  ],
  pen: { 0: [35, 6.2] },
};
