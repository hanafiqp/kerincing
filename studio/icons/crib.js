import { solid, gloss } from "./kit.js";
const C = { base: "#FF7EB6", shade: "#E0538F", light: "#FFE3F0", star: "#FFC94D", heart: "#7FD3FF" };
// Side view of a baby cot: posts, rails and two slats (one shape with three openings),
// with a mobile on an arm clamped to the left post. The mobile (canopy, star, heart) sways from the arm's tip.
const FRAME = "M4.5 24 A2.75 2.75 0 0 1 10 24 V25 H38 V24 A2.75 2.75 0 0 1 43.5 24 V42.5 A1.5 1.5 0 0 1 42 44 H39.5 A1.5 1.5 0 0 1 38 42.5 V41 H10 V42.5 A1.5 1.5 0 0 1 8.5 44 H6 A1.5 1.5 0 0 1 4.5 42.5 Z " +
  "M10 30.5 V37 H16.5 V30.5 Z M20.5 30.5 V37 H27.5 V30.5 Z M31.5 30.5 V37 H38 V30.5 Z";
const ARM = "M6 23 V8 A4 4 0 0 1 10 4 H25.8 V6.6 H10.1 A1.5 1.5 0 0 0 8.6 8.1 V23 Z";
const BAR = "M15 13 A10 7 0 0 1 35 13 Z";
const STAR = "M 19.5 12.5 L 21.3 16.1 L 25.2 16.7 L 22.4 19.4 L 23.1 23.3 L 19.5 21.5 L 15.9 23.3 L 16.6 19.4 L 13.8 16.7 L 17.7 16.1 Z";
const HEART = "M 31 23 C 26.5 19.8 25.6 17.4 25.6 15.8 A 2.9 2.9 0 0 1 31 14.4 A 2.9 2.9 0 0 1 36.4 15.8 C 36.4 17.4 35.5 19.8 31 23 Z";
export default {
  name: "crib", label: "Crib", group: "Hotel room", story: "Mobile sways, lullaby plays", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${ARM}" fill="${C.shade}"/>
  <g data-part="mobile">
    
    <path d="${STAR}" fill="${C.star}" stroke="${C.star}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="${HEART}" fill="${C.heart}" stroke="${C.heart}" stroke-width="1.6" stroke-linejoin="round"/>
    <path d="${BAR}" fill="${C.base}"/></g>
  <rect x="10" y="30.5" width="28" height="6.5" fill="${C.light}"/>
  ${solid(FRAME, C, 1.2).replace(/<path /g, '<path fill-rule="evenodd" ')}
  ${gloss(12, 26.8, 10)}
</svg>`,
  glyph: `
  <path d="${ARM}"/>
  <g data-part="mobile">
    <path d="${STAR}"/><path d="${HEART}"/><path class="gap" d="${BAR}"/><path d="${BAR}"/></g>
  <path fill-rule="evenodd" d="${FRAME}"/>`,
  line: `
  <path d="M7.3 23 V8.8 A3.5 3.5 0 0 1 10.8 5.3 H25"/>
  <g data-part="mobile"><path d="M25 5.3 V6.5"/>
    <path class="s lt" d="${STAR}"/><path class="s" d="${HEART}"/><path class="s" d="${BAR}"/></g>
  <rect class="s lt" x="10" y="30.5" width="28" height="6.5"/><path class="s" fill-rule="evenodd" d="${FRAME}"/>`,
  parts: { mobile: null },
  motion: [{ verb: "ring", part: "mobile", pivot: [25, 5.3], style: "swing", amp: 10, cycles: 3, tone: "none", sfx: "music" }],
  pen: { 4: "M15.99 10.84 L20.44 10.17 Q24.89 9.5 29.34 10.14 L34 10.8", 5: "M11.3 33.75 L36.7 33.75" },
};
