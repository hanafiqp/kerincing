import { solid, gloss } from "./kit.js";
const C = { base: "#F47A20", shade: "#C95A0C", light: "#FFE2C7", tyre: "#3A3F4B", lamp: "#FFE6A3", glow: "#FFD23F" };
// Bajaj, the Jakarta auto rickshaw, side view moving right: a round-nosed cabin with a canvas roof,
// a wide side opening for passengers, a scooter-like nose over the single front wheel, rear wheels behind.
const BODY = "M7 31.5 V13 C7 9.5 9.5 7.5 13 7.5 H32 C33.5 7.5 34.6 8.4 35 9.8 L37.6 19.5 C40.5 21 42.5 24 43 27.5 L43.2 31.5 A2 2 0 0 1 41.2 33.5 H9 A2 2 0 0 1 7 31.5 Z";
const SIDE = "M16 11.5 H27.5 A1.5 1.5 0 0 1 29 13 V30 H16 A1.5 1.5 0 0 1 14.5 28.5 V13 A1.5 1.5 0 0 1 16 11.5 Z";
const SCREEN = "M31.8 11.5 H32.4 A1.2 1.2 0 0 1 33.6 12.4 L35.7 20.4 A1 1 0 0 1 34.7 21.6 H31.8 Z";
const wheel = (part, cx) => `<g data-part="${part}"><circle cx="${cx}" cy="35" r="4.6" fill="${C.tyre}"/>
    <circle cx="${cx}" cy="35" r="2" fill="${C.light}"/><rect class="dt" x="${cx - 0.7}" y="31.2" width="1.4" height="2.2" fill="${C.light}"/></g>`;
export default {
  name: "bajaj", label: "Bajaj", group: "Indonesia", story: "Engine putters, cab shakes, wheels roll", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="cab">${solid(BODY, C, 1.5)}
    <path d="${SIDE}" fill="${C.light}"/><path d="${SCREEN}" fill="${C.light}"/>
    <rect class="dt" x="29" y="28" width="12" height="1.8" fill="${C.shade}" opacity=".7"/>
    <rect class="dt" x="8.8" y="12" width="3.6" height="8" rx="1.5" fill="${C.shade}" opacity=".5"/>
    ${gloss(14, 9.4, 12)}
    <circle class="dt" cx="40.6" cy="25.4" r="1.4" fill="${C.lamp}"/>
    <circle data-part="lamp" cx="40.6" cy="25.4" r="1.8" fill="${C.glow}" opacity="0"/></g>
  ${wheel("wheelB", 13)}
  ${wheel("wheelF", 37.5)}
</svg>`,
  glyph: `
  <g data-part="cab"><path d="${BODY}"/><path class="ko" d="${SIDE}"/><path class="ko" d="${SCREEN}"/>
    <circle data-part="lamp" class="lit" cx="40.6" cy="25.4" r="1.8" opacity="0"/></g>
  <g data-part="wheelB"><circle class="gap" cx="13" cy="35" r="4.6"/><circle cx="13" cy="35" r="4.6"/><circle class="ko" cx="13" cy="35" r="1.8"/></g>
  <g data-part="wheelF"><circle class="gap" cx="37.5" cy="35" r="4.6"/><circle cx="37.5" cy="35" r="4.6"/><circle class="ko" cx="37.5" cy="35" r="1.8"/></g>`,
  line: `
  <g data-part="cab"><path class="s" d="${BODY}"/><path class="s lt" d="${SIDE}"/><path class="s lt" d="${SCREEN}"/>
    <circle data-part="lamp" class="lit" cx="40.4" cy="25.6" r="2" opacity="0"/></g>
  <g data-part="wheelB"><circle class="s lt" cx="13" cy="35" r="4.6"/><circle class="dot" cx="13" cy="35" r="1"/></g>
  <g data-part="wheelF"><circle class="s lt" cx="37.5" cy="35" r="4.6"/><circle class="dot" cx="37.5" cy="35" r="1"/></g>`,
  parts: { cab: null, lamp: "cab", wheelB: null, wheelF: null },
  motion: [
    { verb: "ring", sfx: "engine", part: "cab", pivot: [24, 35], style: "rattle", amp: 1.5, tone: "none" },
    { verb: "spin", part: "wheelB", pivot: [13, 35], turns: 2, duration: 1000, sound: "none", delay: 150 },
    { verb: "spin", part: "wheelF", pivot: [37.5, 35], turns: 2, duration: 1000, sound: "none", delay: 150 },
    { verb: "light", glow: "lamp", blink: 1, hold: 300, tone: "none", delay: 100 },
  ],
  pen: { 0: [37.4, 7.4] },
};
