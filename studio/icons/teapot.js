import { solid, gloss } from "./kit.js";
const C = { base: "#17A897", shade: "#0E7B6E", light: "#BFEFE7", glass: "#E4F7F4", glassShade: "#A9DDD5", tea: "#D98A2B" };
const BODY = "M9 30 H23 C26 28 27 25 26.5 22 C26 17 22 14 16 14 C10 14 6 17 5.5 22 C5 25 6 28 9 30 Z";
const SPOUT = "M24 21 L30.4 14.6 A1.7 1.7 0 0 1 33.2 16.4 L27.5 26.5 Z";
const LID = "M11 14.5 C11 11 13 10 16 10 C19 10 21 11 21 14.5 Z";
// Tea glass: the tea is the round bottom of the glass, so the level line sits 4.5 below the rim.
const GLASS = "M32 31.5 H44 V36 A6 6 0 0 1 32 36 Z";
const TEA = "M32 36 H44 A6 6 0 0 1 32 36 Z";
// Line layer (fun): bigger body, fatter spout, a smaller handle, and the knob is part of the lid (one outline).
const BODY_L = "M8.5 31 H23.5 C27 29 28.5 25.5 28 22 C27.5 16 23 12.5 16 12.5 C9 12.5 4.5 16 4 22 C3.5 25.5 5 29 8.5 31 Z";
const SPOUT_L = "M23 20 L30 13.2 A2.6 2.6 0 0 1 34.2 16.3 L27.5 27 Z";
const LID_L = "M10.5 13.5 C10.5 10.5 12.3 9.4 14.6 9.1 A2.2 2.2 0 1 1 17.4 9.1 C19.7 9.4 21.5 10.5 21.5 13.5 Z";
export default {
  name: "teapot", label: "Teapot", group: "Food & drink", story: "Pot tilts, tea pours, glass fills", color: C.base, accent: "#cf7d3e",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(GLASS, { base: C.glass, shade: C.glassShade }, 1.2)}
  <path data-part="tea" d="${TEA}" fill="${C.tea}"/>
  <path data-part="stream" d="M38.2 28.6 V36.5" fill="none" stroke="${C.tea}" stroke-width="2.4" stroke-linecap="round" opacity="0"/>
  <g data-part="pot">
    <path d="M7.5 18.5 C3 18.5 3 27.5 7.5 27.5" fill="none" stroke="${C.shade}" stroke-width="3.2" stroke-linecap="round"/>
    ${solid(SPOUT, C, 1.2)}
    ${solid(BODY, C, 1.6)}
    <rect class="dt" x="7" y="25" width="18" height="2" rx="1" fill="${C.light}" opacity=".7"/>
    ${solid(LID, C, 1.2)}
    <circle cx="16" cy="8.3" r="2.2" fill="${C.shade}"/>
    ${gloss(10, 17.5, 7)}</g>
</svg>`,
  glyph: `
  <path d="${GLASS}"/><path class="ko" d="M34.3 31.5 H41.7 V36 A3.7 3.7 0 0 1 34.3 36 Z"/>
  <path data-part="tea" d="M34.3 36 H41.7 A3.7 3.7 0 0 1 34.3 36 Z"/>
  <rect data-part="stream" x="37" y="28.6" width="2.4" height="8" rx="1.2" opacity="0"/>
  <g data-part="pot">
    <path d="M7 15.5 C-0.5 15.5 -0.5 30.5 7 30.5 V27 C3.2 27 3.2 19 7 19 Z"/>
    <path d="${SPOUT}"/>
    <path class="gap" d="${BODY}"/><path d="${BODY}"/>
    <rect class="ko dt" x="8" y="25" width="16" height="1.8" rx=".9"/>
    <circle cx="16" cy="8.3" r="2.2"/>
    <path class="gap" d="${LID}"/><path d="${LID}"/></g>`,
  line: `
  <path class="s lt" d="${GLASS}"/>
  <path data-part="tea" class="s" d="${TEA}"/>
  <path data-part="stream" class="liq" d="M38.2 28.6 V36.5" opacity="0"/>
  <g data-part="pot">
    <path d="M5.5 18 C1 18 1 27.5 5.5 27.5"/>
    <path class="s" d="${SPOUT_L}"/>
    <path class="s" d="${BODY_L}"/>
    <path class="s" d="${LID_L}"/></g>`,
  parts: { tea: null, stream: null, pot: null },
  motion: [{ verb: "pour", part: "pot", pivot: [19, 30], angle: 40, hold: 800, stream: "stream", fill: "tea" }],
  pen: { 5: [7.4, 5.6] },
};
