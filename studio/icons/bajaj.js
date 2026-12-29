import { solid, gloss } from "./kit.js";
const C = { base: "#F47A20", shade: "#C95A0C", light: "#FFE2C7", tyre: "#3A3F4B", lamp: "#FFE6A3", glow: "#FFD23F" };
// Bajaj, the Jakarta auto rickshaw, side view moving right: a round-nosed cabin with a canvas roof,
// a wide side opening for passengers, one wheel under the nose and the rear wheels behind.
const BODY = "M6 33 V17 C6 12.5 9 10 13.5 10 H29 C35 10 39 13 41 18 L43.2 26.5 A3 3 0 0 1 43.5 28 V33 A2 2 0 0 1 41.5 35 H8 A2 2 0 0 1 6 33 Z";
const SIDE = "M17 14 H27.5 A1.5 1.5 0 0 1 29 15.5 V25 H17 A1.5 1.5 0 0 1 15.5 23.5 V15.5 A1.5 1.5 0 0 1 17 14 Z";
const SCREEN = "M32 14 H33.5 C35.6 14 37.2 15.4 38 17.6 L39.6 22.5 A1.6 1.6 0 0 1 38 24.6 H32 Z";
const wheel = (part, cx) => `<g data-part="${part}"><circle cx="${cx}" cy="35.5" r="5" fill="${C.tyre}"/>
    <circle cx="${cx}" cy="35.5" r="2" fill="${C.light}"/><rect class="dt" x="${cx - 0.7}" y="31.5" width="1.4" height="2.2" fill="${C.light}"/></g>`;
export default {
  name: "bajaj", label: "Bajaj", group: "Indonesia", story: "Engine putters, cab shakes, wheels roll", color: C.base,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="cab">${solid(BODY, C, 1.5)}
    <path d="${SIDE}" fill="${C.light}"/><path d="${SCREEN}" fill="${C.light}"/>
    <rect class="dt" x="6" y="28" width="35" height="1.8" fill="${C.shade}" opacity=".7"/>
    <rect class="dt" x="8.5" y="15" width="4" height="9" rx="1.5" fill="${C.shade}" opacity=".5"/>
    ${gloss(10, 12.2, 10)}
    <circle class="dt" cx="41.4" cy="25.6" r="1.4" fill="${C.lamp}"/>
    <circle data-part="lamp" cx="41.4" cy="25.6" r="1.8" fill="${C.glow}" opacity="0"/></g>
  ${wheel("wheelB", 13)}
  ${wheel("wheelF", 36)}
</svg>`,
  glyph: `
  <g data-part="cab"><path d="${BODY}"/><path class="ko" d="${SIDE}"/><path class="ko" d="${SCREEN}"/>
    <circle data-part="lamp" class="lit" cx="41.2" cy="25.6" r="1.8" opacity="0"/></g>
  <g data-part="wheelB"><circle class="gap" cx="13" cy="35.5" r="5"/><circle cx="13" cy="35.5" r="5"/><circle class="ko" cx="13" cy="35.5" r="1.8"/></g>
  <g data-part="wheelF"><circle class="gap" cx="36" cy="35.5" r="5"/><circle cx="36" cy="35.5" r="5"/><circle class="ko" cx="36" cy="35.5" r="1.8"/></g>`,
  line: `
  <g data-part="cab"><path class="s" d="${BODY}"/><path class="s lt" d="${SIDE}"/><path class="s lt" d="${SCREEN}"/>
    <circle data-part="lamp" class="lit" cx="41" cy="25.8" r="2" opacity="0"/></g>
  <g data-part="wheelB"><circle class="s lt" cx="13" cy="35.5" r="5"/><circle class="dot" cx="13" cy="35.5" r="1"/></g>
  <g data-part="wheelF"><circle class="s lt" cx="36" cy="35.5" r="5"/><circle class="dot" cx="36" cy="35.5" r="1"/></g>`,
  parts: { cab: null, lamp: "cab", wheelB: null, wheelF: null },
  motion: [
    { verb: "ring", sfx: "engine", part: "cab", pivot: [24, 35], style: "rattle", amp: 1.5, tone: "none" },
    { verb: "spin", part: "wheelB", pivot: [13, 35.5], turns: 2, duration: 1000, sound: "none", delay: 150 },
    { verb: "spin", part: "wheelF", pivot: [36, 35.5], turns: 2, duration: 1000, sound: "none", delay: 150 },
    { verb: "light", glow: "lamp", blink: 1, hold: 300, tone: "none", delay: 100 },
  ],
};
