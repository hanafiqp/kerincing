import { solid, gloss } from "./kit.js";
const C = { base: "#3D8BFF", shade: "#2A66CC", light: "#DCE9FF" };
const BRASS = { base: "#F5C451", shade: "#C9952A" };
// Combination wrench on the diagonal: the open jaw grips a hex nut (top left), the ring end sits bottom right.
// Drawn level in a local frame, then turned 45deg. The nut centre (9.5, 24) lands at (13.75, 13.75).
// The nut's flats lie exactly on the jaw's flats, so one line serves both.
const TILT = `transform="rotate(45 24 24)"`;
const HEAD = "M1.07 19 A9.8 9.8 0 1 1 1.07 29 H12.39 L15.27 24 L12.39 19 Z";
const SHAFT = "M17 20 H38 V28 H17 Z";
const RING = "M34.3 24 A7.2 7.2 0 1 0 48.7 24 A7.2 7.2 0 1 0 34.3 24 Z";
const NUT = "M15.27 24 L12.39 29 H6.61 L3.73 24 L6.61 19 H12.39 Z";
export default {
  name: "wrench", label: "Wrench", group: "Tools", story: "Wrench cranks the nut, click click", color: C.base, accent: BRASS.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="wrench"><g ${TILT}>
    ${solid(SHAFT, C, 1)}${gloss(20, 21.6, 12)}
    ${solid(HEAD, C, 1)}${solid(RING, C, 1)}
    <circle cx="41.5" cy="24" r="3" fill="${C.light}"/>
    ${solid(NUT, BRASS, 0)}<circle class="dt" cx="9.5" cy="24" r="1.9" fill="${BRASS.shade}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="wrench"><g ${TILT}>
    <path d="${SHAFT}"/><path d="${HEAD}"/><path d="${RING}"/><circle class="ko" cx="41.5" cy="24" r="3"/>
    <path class="gap" d="${NUT}"/><path d="${NUT}"/><circle class="ko dt" cx="9.5" cy="24" r="1.7"/></g></g>`,
  line: `
  <g data-part="wrench"><g ${TILT}>
    <path class="s" d="${SHAFT}"/><path class="s" d="${HEAD}"/><path class="s" d="${RING}"/>
    <circle class="s lt" cx="41.5" cy="24" r="2.8"/>
    <path class="s ac" d="${NUT}"/></g></g>`,
  parts: { wrench: null },
  motion: [
    // Ratcheting strokes around the nut; tone "tick" clicks at each end of a stroke (every 170 ms).
    { verb: "ring", part: "wrench", pivot: [13.75, 13.75], style: "swing", amp: 14, cycles: 2, tone: "tick" },
  ],
  pen: { 0: [6.8, 6.2], 1: "M2.37 16.82 L11.49 16.83 Q12.47 16.83 13.34 17.29 Q14.21 17.75 14.7 18.6 L16.7 22.09 Q17.21 22.98 17.21 24 Q17.21 25.02 16.7 25.91 L14.7 29.4 Q14.21 30.25 13.34 30.71 Q12.47 31.17 11.49 31.17 L2.37 31.18", 2: [28.4, 6.2] },
};
