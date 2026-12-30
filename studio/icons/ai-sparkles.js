const C = { base: "#8B5CF6", shade: "#6A3BD6", light: "#EBE1FF" };
const GOLD = { base: "#FFC93C", shade: "#E0A10C" };
// A plump four-point sparkle, the mark the AI icons share.
const spark = (x, y, r, k = 0.34) => `M${x} ${y - r} Q${x + r * k} ${y - r * k} ${x + r} ${y} Q${x + r * k} ${y + r * k} ${x} ${y + r} Q${x - r * k} ${y + r * k} ${x - r} ${y} Q${x - r * k} ${y - r * k} ${x} ${y - r} Z`;
const BIG = spark(20, 27, 17), TOP = spark(37, 11.5, 8), LOW = spark(39, 38, 6);
const depth = (d, c, dy) => `<path class="sh" d="${d}" fill="${c.shade}" transform="translate(0 ${dy})"/><path d="${d}" fill="${c.base}"/>`;
export default {
  name: "ai-sparkles", label: "AI sparkles", group: "AI & hardware", story: "Big sparkle twinkles, small ones follow", color: C.base, accent: GOLD.base,
  body: "ui", size: 0.8,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
  <g data-part="big">${depth(BIG, C, 1.6)}<circle class="hl" cx="17" cy="21.5" r="1.6" fill="#fff" opacity=".5"/></g>
  <g data-part="top">${depth(TOP, GOLD, 1.2)}</g>
  <g data-part="low">${depth(LOW, GOLD, 1)}</g>
</svg>`,
  glyph: `
  <g data-part="big"><path d="${BIG}"/></g><g data-part="top"><path d="${TOP}"/></g><g data-part="low"><path d="${LOW}"/></g>`,
  line: `
  <g data-part="big"><path class="s" d="${BIG}"/></g><g data-part="top"><path class="s ac" d="${TOP}"/></g><g data-part="low"><path class="s ac" d="${LOW}"/></g>`,
  parts: { big: null, top: null, low: null },
  glass: { front: ["big"], back: ["top", "low"] },
  motion: [
    { verb: "pop", sfx: "sparkle", part: "big", scale: 1.15, tone: "none" },
    { verb: "pop", part: "top", scale: 1.45, delay: 200, tone: "none" },
    { verb: "pop", sfx: "sparkle", part: "low", scale: 1.5, delay: 380, tone: "none" },
  ],
  pen: { 0: [10.4, 6.9] },
};
