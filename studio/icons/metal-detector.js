import { solid } from "./kit.js";
const C = { base: "#FFB020", shade: "#DB8A00", light: "#FFF0C2", lamp: "#FF3B4E", grip: "#5C6B8A", gripShade: "#45526E", wave: "#FF6B5B" };
// A guard's handheld metal detector wand, held at a slant: a long flat paddle with a sensing slot,
// a ribbed grip and an alert lamp at the joint. It sweeps side to side, then finds metal: lamp blinks, beep beep.
// Drawn upright around x = 24, then tilted 30 degrees as a whole.
const PADDLE = "M24 2.5 C28.2 2.5 31 5.5 31 9.5 V24 C31 27.5 28.2 30 24 30 C19.8 30 17 27.5 17 24 V9.5 C17 5.5 19.8 2.5 24 2.5 Z";
const SLOT = "M24 7 C25.7 7 26.8 8.2 26.8 10 V20 C26.8 21.8 25.7 23 24 23 C22.3 23 21.2 21.8 21.2 20 V10 C21.2 8.2 22.3 7 24 7 Z";
const GRIP = "M21.5 28 H26.5 A2.5 2.5 0 0 1 29 30.5 V43 A2.5 2.5 0 0 1 26.5 45.5 H21.5 A2.5 2.5 0 0 1 19 43 V30.5 A2.5 2.5 0 0 1 21.5 28 Z";
const LAMP = `cx="24" cy="33.5" r="2.2"`;
const TILT = `transform="translate(0 -1) rotate(-30 24 24)"`;
const WAVES = "M13.5 6.5 A9 9 0 0 0 12 12.5 M34.5 6.5 A9 9 0 0 1 36 12.5";
export default {
  name: "metal-detector", label: "Metal detector", group: "Security", story: "Wand sweeps, lamp blinks, beeps", color: C.base, glowColor: C.lamp, accent: C.grip,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="wand"><g ${TILT}>
    ${solid(GRIP, { base: C.grip, shade: C.gripShade }, 1.2)}
    <rect class="dt" x="20.5" y="38" width="7" height="1.6" rx=".8" fill="${C.gripShade}"/><rect class="dt" x="20.5" y="41.3" width="7" height="1.6" rx=".8" fill="${C.gripShade}"/>
    ${solid(PADDLE, C, 1.6)}
    <path d="${SLOT}" fill="${C.light}"/>
    <path class="hl" d="M19.3 20 V10 C19.3 7.6 20.5 6 22 5.3" fill="none" stroke="#fff" stroke-opacity=".5" stroke-width="1.6" stroke-linecap="round"/>
    <circle ${LAMP} fill="${C.light}"/>
    <circle data-part="lamp" ${LAMP} fill="${C.lamp}" opacity="0"/>
    <path data-part="waves" d="${WAVES}" fill="none" stroke="${C.wave}" stroke-width="2.2" stroke-linecap="round" opacity="0"/></g></g>
</svg>`,
  glyph: `
  <g data-part="wand"><g ${TILT}><path d="${GRIP}"/><path class="gap" d="${PADDLE}"/><path d="${PADDLE}"/><path class="ko" d="${SLOT}"/>
    <circle class="ko" ${LAMP}/><circle data-part="lamp" class="lit" cx="24" cy="33.5" r="1.3" opacity="0"/>
    <path data-part="waves" d="M12.4 6 L14.6 7 A8 8 0 0 0 13.3 12.4 L11 12.6 A10.5 10.5 0 0 1 12.4 6 Z M35.6 6 L33.4 7 A8 8 0 0 1 34.7 12.4 L37 12.6 A10.5 10.5 0 0 0 35.6 6 Z" opacity="0"/></g></g>`,
  line: `
  <g data-part="wand"><g ${TILT}><path class="s ac" d="${GRIP}"/><path class="s" d="${PADDLE}"/><path class="s lt" d="${SLOT}"/>
    <circle class="dot" ${LAMP}/><circle data-part="lamp" class="lit" ${LAMP} opacity="0"/>
    <path data-part="waves" d="${WAVES}" opacity="0"/></g></g>`,
  parts: { wand: null, lamp: "wand", waves: "wand" },
  motion: [
    { verb: "ring", part: "wand", pivot: [33, 40], style: "swing", amp: 12, cycles: 2, tone: "none" },
    { verb: "light", sfx: "beep", glow: "lamp", rays: "waves", blink: 2, hold: 250, delay: 450 },
  ],
  pen: { 0: [16.4, 6.2], 1: [13.4, 6.2], 2: "M23.99 8.3 L23.99 21.7" },
};
