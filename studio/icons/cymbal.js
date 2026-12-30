import { solid, gloss } from "./kit.js";
const C = { base: "#F5B83D", shade: "#C98A14", light: "#FFF0C7", stand: "#5A6B8C", stick: "#E98A4B" };
// Crash cymbal on its stand, tipped the way drummers set it, with a drumstick raised over its high edge.
// The stick strikes, the cymbal crashes and wobbles on the stand.
const TILT = `transform="rotate(-12 24 21)"`;
const PLATE = "M4.5 21 A19.5 6 0 0 1 43.5 21 A19.5 6 0 0 1 4.5 21 Z";
const BELL = "M18 19.6 A6 5.4 0 0 1 30 19.6 Q24 21.8 18 19.6 Z";
// Drumstick from its tip (33, 9) up to the butt (44.5, 3.5).
const STICK = `x="31" y="7.1" width="14.5" height="3.8" rx="1.9" transform="rotate(-25.5 33 9)"`;
export default {
  name: "cymbal", label: "Cymbal", group: "Music", story: "Stick strikes, the cymbal crashes", color: C.base, accent: C.stick,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M24 11.5 V37 M24 36 L15.5 43 M24 36 L32.5 43" fill="none" stroke="${C.stand}" stroke-width="2.6" stroke-linecap="round"/>
  <g data-part="plate"><g ${TILT}>
    <path class="sh" d="${PLATE}" fill="${C.shade}" transform="translate(0 1.6)"/><path d="${PLATE}" fill="${C.base}"/>
    <path class="dt" d="M10.5 21.4 A13.5 3.9 0 0 0 37.5 21.4" fill="none" stroke="${C.shade}" stroke-width="1" opacity=".7"/>
    <path d="${BELL}" fill="${C.light}"/>
    ${gloss(9, 18.4, 7)}</g></g>
  <g data-part="stick"><rect ${STICK} fill="${C.stick}"/></g>
</svg>`,
  glyph: `
  <rect x="22.7" y="10.5" width="2.6" height="26.5" rx="1.3"/>
  <path d="M23.1 34.9 L24.9 37.1 L16.4 44 L14.6 41.8 Z M24.9 34.9 L23.1 37.1 L31.6 44 L33.4 41.8 Z"/>
  <g data-part="plate"><g ${TILT}><path class="gap" d="${PLATE}"/><path d="${PLATE}"/><path class="ko" d="${BELL}"/></g></g>
  <g data-part="stick"><rect class="gap" ${STICK}/><rect ${STICK}/></g>`,
  line: `
  <path d="M24 11.5 V36 M24 36 L15.5 43 M24 36 L32.5 43"/>
  <g data-part="plate"><g ${TILT}><path class="s" d="${PLATE}"/><path class="s lt" d="${BELL}"/></g></g>
  <g data-part="stick"><rect class="s ac" ${STICK}/></g>`,
  parts: { plate: null, stick: null },
  motion: [
    // The crash lands when the stick does.
    { verb: "press", sfx: "crash", sfxAt: 85, part: "stick", hinge: [44, 4], angle: -16, material: "stapler" },
    { verb: "ring", part: "plate", pivot: [24, 21], style: "swing", amp: 7, cycles: 3, tone: "none", delay: 80 },
  ],
  pen: { 1: [31.4, 6.3], 2: "M19.28 19.29 L21.6 18.37 Q23.92 17.45 26.27 18.31 L28.75 19.22", 3: "M44.2 9 L32.3 9" },
};
