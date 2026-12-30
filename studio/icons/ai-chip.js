import { solid, gloss } from "./kit.js";
const C = { base: "#7C6BFF", shade: "#5646D4", light: "#E7E3FF", gold: "#FFC93C" };
// The same package as the CPU icon, with a sparkle where the die sits.
const BODY = "M14 9 H34 A5 5 0 0 1 39 14 V34 A5 5 0 0 1 34 39 H14 A5 5 0 0 1 9 34 V14 A5 5 0 0 1 14 9 Z";
const spark = (x, y, r, k = 0.34) => `M${x} ${y - r} Q${x + r * k} ${y - r * k} ${x + r} ${y} Q${x + r * k} ${y + r * k} ${x} ${y + r} Q${x - r * k} ${y + r * k} ${x - r} ${y} Q${x - r * k} ${y - r * k} ${x} ${y - r} Z`;
const STAR = spark(24, 24, 11.5);
const AT = [16, 24, 32];
const LEGS = AT.map((p) => `M${p} 4.5 V9 M${p} 39 V43.5 M4.5 ${p} H9 M39 ${p} H43.5`).join(" ");
const PINS = AT.map((p) => `<rect x="${p - 1.6}" y="4" width="3.2" height="40" rx="1.6"/><rect x="4" y="${p - 1.6}" width="40" height="3.2" rx="1.6"/>`).join("");
export default {
  name: "ai-chip", label: "AI chip", group: "AI & hardware", story: "Sparkle turns and shines on the chip", color: C.base, accent: C.gold,
  body: "ceramic", size: 0.5,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="chip"><g fill="#B9B2E8">${PINS}</g>
    ${solid(BODY, C, 1.6)}${gloss(14, 11.2, 9)}
    <g data-part="star"><path d="${STAR}" fill="${C.gold}"/></g></g>
</svg>`,
  glyph: `
  <g data-part="chip"><g>${PINS}</g><path d="${BODY}"/><g data-part="star"><path class="ko" d="${STAR}"/></g></g>`,
  line: `
  <g data-part="chip"><path d="${LEGS}"/><path class="s" d="${BODY}"/><g data-part="star"><path class="s ac" d="${STAR}"/></g></g>`,
  parts: { chip: null, star: "chip" },
  motion: [
    { verb: "spin", sfx: "sparkle", part: "star", pivot: [24, 24], turns: 1, duration: 620 },
    { verb: "pop", sfx: "success", part: "chip", scale: 1.07, delay: 700, tone: "none" },
  ],
  pen: { 2: [6.8, 5.6] },
};
