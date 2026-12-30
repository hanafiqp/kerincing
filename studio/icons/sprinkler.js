import { solid, gloss } from "./kit.js";
const C = { base: "#F0524D", shade: "#C2332F", light: "#FFE0DD", bulb: "#FF9A3D", glow: "#FFD54A", water: "#4DB5FF" };
// A pendent fire sprinkler hanging from the ceiling pipe: pipe, hex nut and yoke (one body) holding
// the glass bulb, and the wide deflector plate at the bottom. The bulb glows, then water sprays down.
const BODY = "M20 3 H28 A1 1 0 0 1 29 4 V9 H33.5 A1.5 1.5 0 0 1 35 10.5 V13.5 A1.5 1.5 0 0 1 33.5 15 H33 L30.5 31 H17.5 L15 15 H14.5 A1.5 1.5 0 0 1 13 13.5 V10.5 A1.5 1.5 0 0 1 14.5 9 H19 V4 A1 1 0 0 1 20 3 Z";
const PLATE = "M8 29.5 H40 A3 3 0 0 1 40 35.5 H8 A3 3 0 0 1 8 29.5 Z";
const BULB = "M24 17 A3.5 3.5 0 0 1 27.5 20.5 V24.5 A3.5 3.5 0 0 1 20.5 24.5 V20.5 A3.5 3.5 0 0 1 24 17 Z";
const SPRAY = "M12 37.5 L9 42.5 M24 38 V44 M36 37.5 L39 42.5";
export default {
  name: "sprinkler", label: "Sprinkler", group: "Hotel room", story: "Bulb glows, water sprays down", color: C.base, accent: "#4fb3ee",
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(BODY, C, 1.2)}
  <rect class="dt" x="19" y="5" width="10" height="1.4" fill="${C.shade}"/><rect class="dt" x="15" y="14.6" width="18" height="1.4" fill="${C.shade}"/>
  <path d="${BULB}" fill="${C.bulb}"/>
  <path data-part="glow" d="${BULB}" fill="${C.glow}" opacity="0"/>
  <rect class="hl" x="22.3" y="19.5" width="1.6" height="5" rx=".8" fill="#fff" opacity=".5"/>
  ${solid(PLATE, C, 1.4)}
  <g data-part="head"><path data-part="spray" d="${SPRAY} M18 38 L16.5 43.5 M30 38 L31.5 43.5" fill="none" stroke="${C.water}" stroke-width="2.2" stroke-linecap="round" opacity="0"/></g>
  ${gloss(10, 31.4, 10)}
</svg>`,
  glyph: `
  <path d="${BODY}"/><path class="ko" d="${BULB}"/>
  <g data-part="glow" opacity="0"><path d="M24 19.5 A1.4 1.4 0 0 1 25.4 20.9 V24.1 A1.4 1.4 0 0 1 22.6 24.1 V20.9 A1.4 1.4 0 0 1 24 19.5 Z"/></g>
  <path class="gap" d="${PLATE}"/><path d="${PLATE}"/>
  <g data-part="head"><g data-part="spray" opacity="0">
    <rect x="22.8" y="38" width="2.4" height="6" rx="1.2"/>
    <rect x="9.6" y="37.5" width="2.4" height="5.8" rx="1.2" transform="rotate(31 10.8 37.5)"/>
    <rect x="36" y="37.5" width="2.4" height="5.8" rx="1.2" transform="rotate(-31 37.2 37.5)"/></g></g>`,
  line: `
  <path class="s" d="${BODY}"/>
  <path class="s lt" d="${BULB}"/>
  <g data-part="glow" opacity="0"><path class="lit" d="${BULB}"/></g>
  <path class="s" d="${PLATE}"/>
  <g data-part="head"><path data-part="spray" class="liq" d="${SPRAY}" opacity="0"/></g>`,
  parts: { glow: null, head: null, spray: "head" },
  motion: [
    { verb: "light", glow: "glow", flicker: true, hold: 900, tone: "none" },
    { verb: "pour", part: "head", pivot: [24, 35], angle: 0, stream: "spray", hold: 750, delay: 260, sfx: "rain" },
  ],
  pen: { 0: [29, 6.6], 3: "M41.7 32.5 L6.3 32.5" },
};
