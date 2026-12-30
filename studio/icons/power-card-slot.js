import { solid, gloss } from "./kit.js";
const C = { base: "#B57CF6", shade: "#8B55D0", light: "#F1E6FF", card: "#FFF8EC", cardShade: "#E3D6BF", stripe: "#FFB020", led: "#7CFF8A" };
// The key-card holder by the room door: a wall plate with a slot in its top edge.
// The card slides down into the slot and the power light comes on.
const BACK = "M13 9 H35 V14 H13 Z";
const FRONT = "M10 12 H38 V38 A4 4 0 0 1 34 42 H14 A4 4 0 0 1 10 38 Z";
const CARD = "M17 3 H31 A2 2 0 0 1 33 5 V26 H15 V5 A2 2 0 0 1 17 3 Z";
export default {
  name: "power-card-slot", label: "Key card power slot", group: "Hotel room", story: "Key card slides in, power on", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="${BACK}" fill="${C.shade}"/>
  <g data-part="card"><path d="${CARD}" fill="${C.card}"/>
    <rect x="15" y="6" width="18" height="3.5" fill="${C.stripe}"/></g>
  ${solid(FRONT, C, 1.6)}
  <rect class="dt" x="14" y="16" width="20" height="1.6" rx=".8" fill="${C.shade}"/>
  <circle cx="24" cy="31" r="4" fill="${C.light}"/>
  <circle data-part="led" cx="24" cy="31" r="4" fill="${C.led}" opacity="0"/>
  ${gloss(13, 20, 8)}
</svg>`,
  glyph: `
  <path d="${BACK}"/>
  <g data-part="card"><path class="gap" d="${CARD}"/><path d="${CARD}"/><rect class="ko" x="15" y="6" width="18" height="3"/></g>
  <path class="gap" d="${FRONT}"/><path d="${FRONT}"/><circle class="ko" cx="24" cy="31" r="4"/>
  <g data-part="led" opacity="0"><circle cx="24" cy="31" r="2.2"/></g>`,
  line: `
  <path class="s" d="${BACK}"/>
  <g data-part="card"><path class="s lt" d="${CARD}"/><path d="M15.5 8 H32.5"/></g>
  <path class="s" d="${FRONT}"/>
  <circle class="s lt" cx="24" cy="31" r="4"/>
  <g data-part="led" opacity="0"><circle class="lit" cx="24" cy="31" r="3.2"/></g>`,
  parts: { card: null, led: null },
  motion: [
    { verb: "slide", part: "card", by: [0, 5], hold: 700, material: "switch" },
    { verb: "light", glow: "led", delay: 120, hold: 450, sfx: "beep" },
  ],
  pen: { 0: "M14.3 11.5 L33.7 11.5", 1: [6.2, 6.2], 3: [33.2, 7.4] },
};
