const C = { base: "#A3E635", shade: "#78B814", light: "#ECFBC9" };
const INK = { base: "#FDE047", shade: "#E0BE10" };
// A fat highlighter drawn upright, then tilted 45deg; its chisel tip points down-left.
// The outer group slides along the line, and a wide yellow band appears behind the tip.
const TILT = `transform="rotate(45 24 24)"`;
const BODY = "M17 9 A4.5 4.5 0 0 1 21.5 4.5 H26.5 A4.5 4.5 0 0 1 31 9 V30 H17 Z";
const COLLAR = "M16 30 H32 V34.5 H16 Z";
const NECK = "M17.5 34.5 H30.5 L28 39 H20 Z";
const TIP = "M20.5 39 H27.5 V42 L20.5 45.5 Z";
const BAND = "M10 36.5 H25 A3 3 0 0 1 25 42.5 H10 A3 3 0 0 1 10 36.5 Z";
export default {
  name: "highlighter", label: "Highlighter", group: "Editing & text", story: "Highlighter squeaks a bright band", color: C.base, accent: INK.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path data-part="band" d="${BAND}" fill="${INK.base}" opacity="0"/>
  <g data-part="pen"><g ${TILT}>
    <path d="${BODY}" fill="${C.base}"/><rect class="sh" x="27.5" y="7" width="3.5" height="23" fill="${C.shade}"/>
    <rect class="hl" x="19.5" y="9" width="1.8" height="17" rx=".9" fill="#fff" opacity=".45"/>
    <path d="${NECK}" fill="${C.shade}"/>
    <path d="${TIP}" fill="${INK.base}"/>
    <path d="${COLLAR}" fill="${C.light}"/></g></g>
</svg>`,
  glyph: `
  <path data-part="band" d="${BAND}" opacity="0"/>
  <g data-part="pen"><g ${TILT}>
    <path d="${BODY}"/><path d="${NECK}"/><path d="${TIP}"/>
    <path class="gap" d="${COLLAR}"/><path d="${COLLAR}"/></g></g>`,
  line: `
  <path data-part="band" class="lit" d="${BAND}" opacity="0"/>
  <g data-part="pen"><g ${TILT}>
    <path class="s" d="${BODY}"/><path class="s" d="${NECK}"/><path class="s ac" d="${TIP}"/>
    <path class="s lt" d="${COLLAR}"/></g></g>`,
  parts: { band: null, pen: null },
  motion: [
    { verb: "slide", sfx: "squeak", part: "pen", by: [13, 0], hold: 380, material: "none" },
    { verb: "light", glow: "band", delay: 80, hold: 700, tone: "none" },
  ],
  pen: { 1: [8.6, 6.2], 2: "M18.8 36.75 L29.2 36.75", 4: "M17.3 32.25 L30.7 32.25" },
};
