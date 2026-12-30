import { solid, gloss } from "./kit.js";
const C = { base: "#FF6B5B", shade: "#D64A3B", light: "#FFE1DC", glass: "#DDF3FF", glow: "#FFD24D" };
// Airport tower: a stout tapered shaft, the glass cab on top and a beacon on its roof.
const CAB = "M10.5 12 H20.5 A3.5 3.5 0 0 1 27.5 12 H37.5 A2 2 0 0 1 39.4 14.6 L36 27 H12 L8.6 14.6 A2 2 0 0 1 10.5 12 Z";
const GLASS = "M14.5 16 H33.5 L32.5 22.5 H15.5 Z";
const TOWER = "M17.5 27 H30.5 L34 42 A1.6 1.6 0 0 1 32.4 44 H15.6 A1.6 1.6 0 0 1 14 42 Z";
const LAMP = "M20.5 12 A3.5 3.5 0 0 1 27.5 12 Z";
export default {
  name: "control-tower", label: "Control tower", group: "Airport", story: "Beacon blinks on top of the tower", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(TOWER, C, 0)}<rect class="dt" x="22.5" y="30" width="3" height="5" rx="1" fill="${C.light}"/>
  ${solid(CAB, C, 1.4)}
  <path d="${GLASS}" fill="${C.glass}"/>
  <path class="dt" d="M20 16 H21.4 L21 22.5 H19.6 Z M26.6 16 H28 L28.4 22.5 H27 Z" fill="${C.shade}" opacity=".5"/>
  ${gloss(13, 13.2, 6)}
  <path data-part="beacon" d="${LAMP}" fill="${C.glow}" opacity="0"/>
  <g data-part="rays" opacity="0" stroke="${C.glow}" stroke-width="2" stroke-linecap="round">
    <path d="M15 8 L17 9 M33 8 L31 9 M24 3 V5"/></g>
</svg>`,
  glyph: `
  <path d="${TOWER}"/>
  <path class="gap" d="${CAB}"/><path d="${CAB}"/>
  <path class="ko" d="${GLASS}"/>
  <path data-part="beacon" class="lit" d="M22 11 A2 2 0 0 1 26 11 Z" opacity="0"/>
  <g data-part="rays" opacity="0"><path d="M14.5 7 L17.5 8.5 L16.8 10 L13.8 8.5 Z M33.5 7 L30.5 8.5 L31.2 10 L34.2 8.5 Z"/></g>`,
  line: `
  <path class="s" d="${TOWER}"/>
  <path class="s" d="${CAB}"/><path class="s lt" d="${GLASS}"/>
  <path data-part="beacon" class="lit" d="${LAMP}" opacity="0"/>
  <g data-part="rays" opacity="0"><path d="M15.5 8 L17 9 M32.5 8 L31 9"/></g>`,
  parts: { beacon: null, rays: null },
  motion: [{ verb: "light", sfx: "beep", glow: "beacon", rays: "rays", blink: 2, hold: 380 }],
  pen: { 0: [20.6, 5.6], 1: [23, 6.4], 2: "M15.8 19.25 L32.2 19.25" },
};
