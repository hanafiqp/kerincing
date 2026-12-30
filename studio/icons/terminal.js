import { solid } from "./kit.js";
const C = { base: "#12B886", shade: "#0B8C65", light: "#FFF8E8" };
const TILE = "M11 6.5 H37 A7 7 0 0 1 44 13.5 V34.5 A7 7 0 0 1 37 41.5 H11 A7 7 0 0 1 4 34.5 V13.5 A7 7 0 0 1 11 6.5 Z";
const PROMPT = "M14.48 13.52 L21.48 20.52 A2.8 2.8 0 0 1 21.48 24.48 L14.48 31.48 A2.8 2.8 0 0 1 10.52 27.52 L15.54 22.5 L10.52 17.48 A2.8 2.8 0 0 1 14.48 13.52 Z";
const CURSOR = "M25.5 28.7 L34.5 28.7 A2.8 2.8 0 0 1 34.5 34.3 L25.5 34.3 A2.8 2.8 0 0 1 25.5 28.7 Z";
export default {
  name: "terminal", label: "Terminal", group: "Code & git", story: "Prompt nudges, the cursor blinks", color: C.base,
  body: "ui", size: 1.4,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(TILE, C, 1.6)}
  <path data-part="prompt" d="${PROMPT}" fill="${C.light}"/><path data-part="cursor" d="${CURSOR}" fill="${C.light}"/>
</svg>`,
  glyph: `
  <path d="${TILE}"/><path data-part="prompt" class="ko" d="${PROMPT}"/><path data-part="cursor" class="ko" d="${CURSOR}"/>`,
  line: `
  <path class="s" d="${TILE}"/><path data-part="prompt" class="s lt" d="${PROMPT}"/><path data-part="cursor" class="s lt" d="${CURSOR}"/>`,
  parts: { prompt: null, cursor: null },
  motion: [
    { verb: "slide", part: "prompt", by: [2.5, 0], hold: 60, material: "none", sfx: "typing" },
    { verb: "light", glow: "cursor", blink: 3, hold: 200, tone: "none", delay: 200 },
  ],
  pen: { 0: [38.6, 7.4], 1: "M11.44 14.44 L19.5 22.5 L11.44 30.56", 2: "M36 31.5 L24 31.5" },
};
