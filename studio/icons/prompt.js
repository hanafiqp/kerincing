import { solid, gloss } from "./kit.js";
const C = { base: "#5E7BFF", shade: "#3E57D4", light: "#E6EBFF", gold: "#FFC93C", goldShade: "#D99A1A" };
// The box you type a request to an AI in: a sparkle, a waiting caret, and a round send button.
const FIELD = "M11 8 H37 A7 7 0 0 1 44 15 V33 A7 7 0 0 1 37 40 H11 A7 7 0 0 1 4 33 V15 A7 7 0 0 1 11 8 Z";
const spark = (x, y, r, k = 0.34) => `M${x} ${y - r} Q${x + r * k} ${y - r * k} ${x + r} ${y} Q${x + r * k} ${y + r * k} ${x} ${y + r} Q${x - r * k} ${y + r * k} ${x - r} ${y} Q${x - r * k} ${y - r * k} ${x} ${y - r} Z`;
const STAR = spark(14.5, 18.5, 7.5);
export default {
  name: "prompt", label: "Prompt", group: "AI & hardware", story: "Caret blinks, send button is pressed", color: C.base, accent: C.gold,
  body: "ui", size: 1,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  ${solid(FIELD, C, 1.8)}${gloss(20, 10.4, 12)}
  <g data-part="star"><path d="${STAR}" fill="${C.gold}"/></g>
  <rect data-part="caret" x="25" y="13" width="2.8" height="11" rx="1.3" fill="${C.light}"/>
  
  <g data-part="send"><circle class="sh" cx="35" cy="31.6" r="5.5" fill="${C.shade}"/><circle cx="35" cy="30.8" r="5.5" fill="${C.light}"/>
    <path d="M35 33.4 V28.4 M32.7 30.6 L35 28.3 L37.3 30.6" fill="none" stroke="${C.shade}" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></g>
</svg>`,
  glyph: `
  <path d="${FIELD}"/><g data-part="star"><path class="ko" d="${STAR}"/></g>
  <rect data-part="caret" class="ko" x="25" y="13" width="3" height="11" rx="1.4"/>
  
  <g data-part="send"><circle class="ko" cx="35" cy="30.8" r="5.5"/><path class="dt" d="M35 27 L38.6 31 H36.2 V34 H33.8 V31 H31.4 Z"/></g>`,
  line: `
  <path class="s" d="${FIELD}"/><g data-part="star"><path class="s ac" d="${STAR}"/></g>
  <path data-part="caret" d="M26.5 13.5 V23.5"/>
  <g data-part="send"><circle class="s lt" cx="35" cy="31.4" r="5.4"/><path class="dt" d="M32.7 32.6 L35 30 L37.3 32.6"/></g>`,
  parts: { star: null, caret: null, send: null },
  motion: [
    { verb: "light", sfx: "typing", glow: "caret", blink: 2, hold: 120, tone: "none" },
    { verb: "press", part: "send", depth: 1.8, delay: 620 },
    { verb: "pop", sfx: "sparkle", part: "star", scale: 1.2, delay: 760, tone: "none" },
  ],
  pen: { 0: [38, 7.4] },
};
