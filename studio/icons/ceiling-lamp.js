import { solid } from "./kit.js";
const C = { base: "#1FB6D9", shade: "#1489A6", light: "#D5F4FB", bulb: "#FFF3CF", glow: "#FFD54A" };
// Pendant lamp: a ceiling plate, a short cord and a wide dome with the bulb peeking out below.
// It clicks on, swaying a little on the cord, and throws a pool of light down.
const PLATE = "M16 4 H32 A1.5 1.5 0 0 1 33.5 5.5 V6 A3 3 0 0 1 30.5 9 H17.5 A3 3 0 0 1 14.5 6 V5.5 A1.5 1.5 0 0 1 16 4 Z";
const DOME = "M20 18 V16.5 A2 2 0 0 1 22 14.5 H26 A2 2 0 0 1 28 16.5 V18 C37 19.3 43 25 44 31.6 A1.7 1.7 0 0 1 42.3 33.5 H5.7 A1.7 1.7 0 0 1 4 31.6 C5 25 11 19.3 20 18 Z";
const BULB = "M17.5 33 A6.5 6.2 0 0 0 30.5 33 Z";
const BEAM = "M9 34.5 H39 L43 44 H5 Z";
export default {
  name: "ceiling-lamp", label: "Ceiling lamp", group: "Home & furniture", story: "Clicks on, sways, light spills down", color: C.base, glowColor: C.glow,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="lamp"><path data-part="beam" d="${BEAM}" fill="${C.glow}" fill-opacity=".6" opacity="0"/>
    <rect x="22.7" y="7" width="2.6" height="9" fill="${C.shade}"/>
    <path d="${BULB}" fill="${C.bulb}"/><path data-part="bulb" d="${BULB}" fill="${C.glow}" opacity="0"/>
    ${solid(DOME, C, 1)}
    <path class="hl" d="M11.5 27 C13.5 24.4 16 22.8 19 21.8" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="2" stroke-linecap="round"/></g>
  ${solid(PLATE, C, 0)}
</svg>`,
  glyph: `
  <g data-part="lamp"><g data-part="beam" opacity="0"><rect x="22.7" y="42" width="2.6" height="4" rx="1.3"/>
      <rect x="11.5" y="37" width="2.6" height="6" rx="1.3" transform="rotate(35 12.8 40)"/><rect x="33.9" y="37" width="2.6" height="6" rx="1.3" transform="rotate(-35 35.2 40)"/></g>
    <rect x="22.7" y="7" width="2.6" height="9"/>
    <path d="${BULB}"/><path data-part="bulb" class="lit" d="M20.5 34 A3.6 3 0 0 0 27.5 34 Z" opacity="0"/>
    <path class="gap" d="${DOME}"/><path d="${DOME}"/></g>
  <path d="${PLATE}"/>`,
  line: `
  <g data-part="lamp"><path data-part="beam" class="lit" d="${BEAM}" opacity="0"/>
    <rect class="s" x="22" y="7" width="4" height="9"/>
    <path class="s lt" d="${BULB}"/><path data-part="bulb" class="lit" d="M19.5 34 A4.6 4.2 0 0 0 28.5 34 Z" opacity="0"/>
    <path class="s" d="${DOME}"/></g>
  <path class="s" d="${PLATE}"/>`,
  parts: { lamp: null, beam: "lamp", bulb: "lamp" },
  motion: [
    { verb: "light", glow: ["bulb", "beam"], hold: 900, tone: "none", sfx: "click" },
    { verb: "ring", part: "lamp", pivot: [24, 7], style: "swing", amp: 6, cycles: 3, tone: "none", delay: 60 },
  ],
  pen: { 1: "M24 8.3 L24 14.7", 4: [17, 7], 5: "M15.8 6.47 L32.2 6.47" },
};
