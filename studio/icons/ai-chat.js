import { solid, gloss } from "./kit.js";
const C = { base: "#12B5A6", shade: "#0B867B", light: "#D5F8F3", gold: "#FFC93C" };
// A speech bubble whose message is a sparkle.
const BUBBLE = "M12 5 H36 A8 8 0 0 1 44 13 V28 A8 8 0 0 1 36 36 H22 L13.6 42.8 A1.2 1.2 0 0 1 11.6 41.9 V36 A8 8 0 0 1 4 28 V13 A8 8 0 0 1 12 5 Z";
const spark = (x, y, r, k = 0.34) => `M${x} ${y - r} Q${x + r * k} ${y - r * k} ${x + r} ${y} Q${x + r * k} ${y + r * k} ${x} ${y + r} Q${x - r * k} ${y + r * k} ${x - r} ${y} Q${x - r * k} ${y - r * k} ${x} ${y - r} Z`;
const STAR = spark(24, 20.5, 11.5);
export default {
  name: "ai-chat", label: "AI chat", group: "AI & hardware", story: "Bubble pops up, sparkle answers", color: C.base, accent: C.gold,
  body: "ui", size: 0.9,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="bubble">${solid(BUBBLE, C, 1.8)}${gloss(11, 7.4, 11)}
    <g data-part="star"><path d="${STAR}" fill="${C.gold}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="bubble"><path d="${BUBBLE}"/><g data-part="star"><path class="ko" d="${STAR}"/></g></g>`,
  line: `
  <g data-part="bubble"><path class="s" d="${BUBBLE}"/><g data-part="star"><path class="s ac" d="${STAR}"/></g></g>`,
  parts: { bubble: null, star: "bubble" },
  motion: [
    { verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%" },
    { verb: "pop", sfx: "sparkle", part: "star", scale: 1.15, delay: 330, tone: "none" },
  ],
  pen: { 0: [38, 7.4] },
};
