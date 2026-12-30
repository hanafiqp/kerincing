import { solid } from "./kit.js";
const C = { base: "#FFC21A", shade: "#D99A00", light: "#FFF0C2", cork: "#FFF4E2", corkShade: "#E8CFAE", band: "#FF4F5E" };
// Shuttlecock standing on its cork: a flared skirt with a curved rim on top,
// a rounded cork at the bottom with a red band where the skirt is glued in.
const SKIRT = "M19 33 L9.5 9.5 C9.2 8.6 9.8 7.8 10.8 7.6 C19.5 6 28.5 6 37.2 7.6 C38.2 7.8 38.8 8.6 38.5 9.5 L29 33 Z";
const CORK = "M17.5 33 H30.5 V36.5 A6.5 6.5 0 0 1 17.5 36.5 Z";
const BAND = "M17.5 32 H30.5 V35.5 H17.5 Z";
const RIBS = "M21.5 31 L16.5 10.5 M26.5 31 L31.5 10.5";
export default {
  name: "badminton", label: "Badminton", group: "Sports", story: "Shuttle is hit up, flips over, drops back", color: C.base, accent: C.band,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="shuttle"><g data-part="flip">
    ${solid(SKIRT, C, 1.2)}
    <path class="dt" d="${RIBS}" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    <path class="dt" d="M12.5 16.5 C20 15.5 28 15.5 35.5 16.5" fill="none" stroke="${C.shade}" stroke-width="1.6" stroke-linecap="round"/>
    ${solid(CORK, { base: C.cork, shade: C.corkShade }, 1.2)}
    <path d="${BAND}" fill="${C.band}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="shuttle"><g data-part="flip">
    <path d="${SKIRT}"/><path class="ko dt" d="M20.7 31 L15.7 10.5 H17.3 L22.3 31 Z M27.3 31 L32.3 10.5 H30.7 L25.7 31 Z"/>
    <path class="gap" d="${CORK}"/><path d="${CORK}"/><rect class="ko" x="17.5" y="32" width="13" height="2"/></g></g>`,
  line: `
  <g data-part="shuttle"><g data-part="flip">
    <path class="s" d="${SKIRT}"/><path class="dt" d="M22 30 L18 12 M26 30 L30 12"/>
    <path class="s lt" d="${CORK}"/><path class="s ac" d="${BAND}"/></g></g>`,
  parts: { shuttle: null, flip: "shuttle" },
  motion: [
    { verb: "slide", sfx: "swoosh", part: "shuttle", by: [0, -4], hold: 240, material: "none" },
    { verb: "spin", part: "flip", pivot: [24, 24], turns: 1, duration: 760, sound: "none" },
  ],
  pen: { 0: [59, 6.6], 3: "M18.8 33.75 L29.2 33.75" },
};
