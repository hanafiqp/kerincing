import { solid, gloss } from "./kit.js";
const C = { base: "#5CCB8A", shade: "#33A065", light: "#DDF7E8", tyre: "#3A3F4B", seat: "#6B4F3A", lamp: "#FFF3C4", glow: "#FFD23F" };
// Motor scooter (step-through), side view, facing right: rounded rear cowl over the back wheel,
// a low floorboard, a leg shield rising to the handlebar, headlamp on the front.
const BODY = "M5 31 A11 11 0 0 1 15 21 H19 A3 3 0 0 1 22 24 V27.5 H29.5 L32 12.5 A1.5 1.5 0 0 1 33.5 11.2 H36 A1.5 1.5 0 0 1 37.5 12.5 L35.5 22 L40.5 29.5 A2 2 0 0 1 38.8 32.5 H6.5 A1.5 1.5 0 0 1 5 31 Z";
const BODY_L = "M5 31 A11 11 0 0 1 9 22.5 V19 A2.5 2.5 0 0 1 11.5 16.5 H18.5 A2.5 2.5 0 0 1 21 19 V21.8 A3 3 0 0 1 22 24 V27.5 H29.5 L32 12.5 A1.5 1.5 0 0 1 33.5 11.2 H36 A1.5 1.5 0 0 1 37.5 12.5 L35.5 22 L40.5 29.5 A2 2 0 0 1 38.8 32.5 H6.5 A1.5 1.5 0 0 1 5 31 Z";
const SEAT = "M8.5 18.5 A2 2 0 0 1 10.5 16.5 H19 A2 2 0 0 1 21 18.5 V19 H8.5 Z";
const WB = [12, 35.5], WF = [37, 35.5];
export default {
  name: "scooter", label: "Scooter", group: "Vehicles", story: "Engine buzzes, wheels roll, headlamp on", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <path d="M30 9 H38.5" stroke="${C.tyre}" stroke-width="2.2" stroke-linecap="round"/>
  <path d="${SEAT}" fill="${C.seat}"/>
  ${solid(BODY, C, 1.4)}
  <circle cx="38.6" cy="15" r="2.6" fill="${C.lamp}"/>
  <circle data-part="lamp" cx="38.6" cy="15" r="2.6" fill="${C.glow}" opacity="0"/>
  <rect class="dt" x="22" y="27.5" width="7.5" height="1.6" fill="${C.shade}"/>
  ${gloss(9, 23.5, 6)}
  <g data-part="wheelB"><circle cx="12" cy="35.5" r="4.6" fill="${C.tyre}"/><circle cx="12" cy="33" r="1.2" fill="${C.light}"/></g>
  <g data-part="wheelF"><circle cx="37" cy="35.5" r="4.6" fill="${C.tyre}"/><circle cx="37" cy="33" r="1.2" fill="${C.light}"/></g>
</svg>`,
  glyph: `
  <rect x="29.5" y="8" width="9.5" height="2.4" rx="1.2"/>
  <path d="M8.5 18 A2.5 2.5 0 0 1 11 15.5 H18.5 A2.5 2.5 0 0 1 21 18 Z"/>
  <path class="gap" d="${BODY}"/><path d="${BODY}"/>
  <circle class="ko" cx="38.6" cy="15" r="2.4"/>
  <circle data-part="lamp" cx="38.6" cy="15" r="1.3" opacity="0"/>
  <g data-part="wheelB"><circle class="gap" cx="12" cy="35.5" r="4.6"/><circle cx="12" cy="35.5" r="4.6"/><circle class="ko" cx="12" cy="34" r="1.3"/></g>
  <g data-part="wheelF"><circle class="gap" cx="37" cy="35.5" r="4.6"/><circle cx="37" cy="35.5" r="4.6"/><circle class="ko" cx="37" cy="34" r="1.3"/></g>`,
  line: `
  <path d="M30 9 H38.5"/>
  <path class="s" d="${BODY_L}"/>
  <circle class="s lt" cx="39.5" cy="15.5" r="2.2"/>
  <circle data-part="lamp" class="lit" cx="39.5" cy="15.5" r="2.2" opacity="0"/>
  <g data-part="wheelB"><circle class="s" cx="12" cy="35.5" r="4.2"/><circle class="dot" cx="12" cy="33.4" r="1"/></g>
  <g data-part="wheelF"><circle class="s" cx="37" cy="35.5" r="4.2"/></g>`,
  parts: { lamp: null, wheelB: null, wheelF: null },
  motion: [
    { verb: "spin", sfx: "engine", part: "wheelB", pivot: WB, turns: 2, duration: 1000, sound: "none" },
    { verb: "spin", part: "wheelF", pivot: WF, turns: 2, duration: 1000, sound: "none" },
    { verb: "light", glow: "lamp", hold: 500, tone: "none", delay: 150 },
  ],
  pen: { 1: [49.4, 7.4] },
};
