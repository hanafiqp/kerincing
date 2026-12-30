import { solid } from "./kit.js";
const C = { base: "#D946EF", shade: "#A92BBD" };
// Drawn upright, then tilted 30 degrees; the liquid's top edge is cut so it stays level.
const TUBE = "M15 5 H33 V37 A9 9 0 0 1 15 37 Z";
const AIR = "M18.5 9 H29.5 V15.6 L18.5 21.9 Z"; // the empty part, above the liquid
const LIQUID = "M15 25.2 L33 14.8 V37 A9 9 0 0 1 15 37 Z";
const RIM = "M13.7 0.5 H34.3 A3.2 3.2 0 0 1 37.5 3.7 V4.3 A3.2 3.2 0 0 1 34.3 7.5 H13.7 A3.2 3.2 0 0 1 10.5 4.3 V3.7 A3.2 3.2 0 0 1 13.7 0.5 Z";
export default {
  name: "test-tube", label: "Test tube", group: "Build & deploy", story: "Tube swirls, the liquid bubbles", color: C.base,
  body: "glass", size: 0.6,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g transform="rotate(30 24 24)"><g data-part="tube"><path d="${TUBE}" fill="#F6E3FA"/>${solid(LIQUID, C, 1)}${solid(RIM, C, 1)}
    <g data-part="bubbles"><circle cx="26.5" cy="27" r="2.6" fill="#fff" opacity=".85"/><circle cx="21.5" cy="35" r="2" fill="#fff" opacity=".85"/></g></g></g>
</svg>`,
  glyph: `
  <g transform="rotate(30 24 24)"><g data-part="tube"><path d="${TUBE}"/><path class="ko" d="${AIR}"/><path class="gap" d="${RIM}"/><path d="${RIM}"/>
    <g data-part="bubbles"><circle class="ko" cx="26.5" cy="27" r="2.6"/><circle class="ko" cx="21.5" cy="35" r="2"/></g></g></g>`,
  line: `
  <g transform="rotate(30 24 24)"><g data-part="tube"><path class="s lt" d="${TUBE}"/><path class="s" d="${LIQUID}"/><path class="s" d="${RIM}"/>
    <g data-part="bubbles"><circle class="s lt" cx="26.5" cy="27" r="2.6"/><circle class="dot" cx="21" cy="35.5" r="1.6"/></g></g></g>`,
  parts: { tube: null, bubbles: "tube" },
  motion: [
    { verb: "ring", part: "tube", pivot: [24, 4], amp: 11, cycles: 2, tone: "tick" },
    { verb: "slide", part: "bubbles", by: [0, -5], hold: 160, material: "none", sfx: "bubble", delay: 80 },
  ],
  pen: { 0: [98, 7.4], 2: "M36.2 4 L11.8 4" },
};
