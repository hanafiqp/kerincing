import { solid, gloss } from "./kit.js";
const C = { base: "#FFB82E", shade: "#D98E08", light: "#FFF6E0", hill: "#46B87A", sun: "#FF7A59", nail: "#8A5A2B" };
// A wide framed landscape hanging by a wire from a nail. Knocked askew, it swings on the nail and comes to rest level.
const FRAME = "M8 14 H40 A3 3 0 0 1 43 17 V39 A3 3 0 0 1 40 42 H8 A3 3 0 0 1 5 39 V17 A3 3 0 0 1 8 14 Z";
const PIC = "M10.5 19.5 H37.5 V36.5 H10.5 Z";
const HILL = "M10.5 32.5 C14.5 28 18.5 28.5 21.5 31.5 C25.5 24.5 33 24 37.5 30 V36.5 H10.5 Z";
export default {
  name: "picture-frame", label: "Picture frame", group: "Home & furniture", story: "Knocked askew, swings back level", color: C.base, accent: C.hill,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="frame"><path d="M12 15 L24 6.5 L36 15" fill="none" stroke="${C.nail}" stroke-width="2" stroke-linejoin="round"/>
    ${solid(FRAME, C, 1.4)}<path d="${PIC}" fill="${C.light}"/>
    <circle cx="16.5" cy="24.5" r="2.6" fill="${C.sun}"/><path d="${HILL}" fill="${C.hill}"/>${gloss(9, 15.8, 12)}</g>
  <circle cx="24" cy="6.5" r="2.5" fill="${C.nail}"/>
</svg>`,
  glyph: `
  <g data-part="frame"><path d="M24 5 L38 14.9 H33.9 L24 7.9 L14.1 14.9 H10 Z"/>
    <path d="${FRAME}"/><path class="ko" d="${PIC}"/><circle cx="16.5" cy="24.3" r="2.5"/><path d="${HILL}"/></g>
  <circle cx="24" cy="6.5" r="2.8"/>`,
  line: `
  <g data-part="frame"><path d="M12 14 L24 6.5 L36 14"/>
    <path class="s" d="${FRAME}"/><path class="s lt" d="${PIC}"/><circle class="s" cx="17" cy="25" r="3"/><path class="s ac" d="${HILL}"/></g>
  <circle class="dot" cx="24" cy="6.5" r="1.6"/>`,
  parts: { frame: null },
  motion: [{ verb: "ring", part: "frame", pivot: [24, 6.5], style: "swing", amp: 8, cycles: 3, tone: "tick" }],
  pen: { 1: [38.6, 7.4] },
};
