import { solid, gloss } from "./kit.js";
const C = { base: "#F59F00", shade: "#C47A00", light: "#FFE3A1", stick: "#E8504F", stickShade: "#B8363A", dust: "#C9C2B6" };
const STICK = "M24 4 A1.6 1.6 0 0 1 25.6 5.6 V24 H22.4 V5.6 A1.6 1.6 0 0 1 24 4 Z";
const BAND = "M19 23 H29 A2.5 2.5 0 0 1 31.5 25.5 V26.5 A2.5 2.5 0 0 1 29 29 H19 A2.5 2.5 0 0 1 16.5 26.5 V25.5 A2.5 2.5 0 0 1 19 23 Z";
const BRISTLES = "M18 28 H30 L37.6 39.4 A2.8 2.8 0 0 1 35.3 43.5 H12.7 A2.8 2.8 0 0 1 10.4 39.4 Z";
// Dust puffs kicked up on either side of the sweep.
const cloud = (cx, cy) => `M${cx - 3.6} ${cy + 2} A2 2 0 0 1 ${cx - 2.8} ${cy - 1.2} A2.7 2.7 0 0 1 ${cx + 2.4} ${cy - 1.4} A2 2 0 0 1 ${cx + 3.6} ${cy + 2} Z`;
const puff = (part, cx, cls) => `<g data-part="${part}" opacity="0"${cls === "svg" ? ` fill="${C.dust}"` : ""}><path${cls === "line" ? ' class="s lt"' : ""} d="${cloud(cx, 40)}"/></g>`;
export default {
  name: "broom", label: "Broom", group: "Housekeeping", story: "Broom sweeps, dust puffs fly", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${puff("dustL", 6.5, "svg")}${puff("dustR", 41.5, "svg")}
  <g data-part="broom">
    <path d="${STICK}" fill="${C.stick}"/>
    ${solid(BRISTLES, C, 1.4)}
    <path class="dt" d="M20 31 L17 41 M24 31 V41 M28 31 L31 41" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    ${solid(BAND, { base: C.stick, shade: C.stickShade }, 1.2)}
    ${gloss(19, 24.2, 6)}</g>
</svg>`,
  glyph: `
  ${puff("dustL", 6.5, "glyph")}${puff("dustR", 41.5, "glyph")}
  <g data-part="broom">
    <path d="${STICK}"/><path d="${BRISTLES}"/>
    <path class="ko dt" d="M20.6 31 L17.6 41 L16.4 40.6 L19.4 30.6 Z M23.4 31 H24.6 V41 H23.4 Z M27.4 31 L30.4 41 L31.6 40.6 L28.6 30.6 Z"/>
    <path class="gap" d="${BAND}"/><path d="${BAND}"/></g>`,
  line: `
  ${puff("dustL", 6.5, "line")}${puff("dustR", 41.5, "line")}
  <g data-part="broom">
    <path d="M24 5 V23"/><path class="s" d="${BRISTLES}"/>
    <path class="s" d="${BAND}"/></g>`,
  parts: { dustL: null, dustR: null, broom: null },
  motion: [{ verb: "ring", sfx: "rustle", part: "broom", pivot: [24, 4], style: "swing", amp: 9, cycles: 3, tone: "none", waves: ["dustL", "dustR"] }],
  pen: { 3: [17.6, 6.2], 4: "M30.2 26 L17.8 26" },
};
