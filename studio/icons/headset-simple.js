// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "headset-simple",
  label: "Headset simple",
  group: "Gear & gadgets",
  story: "How can I help?",
  color: "#16B8C4",
  accent: "#7C8DB5",
  body: "plastic",
  size: 0.4,
  simple: "headset",
  line: `<g data-part="all"><path class="s" d="M38 23 H39 A4 4 0 0 1 43 27 V32 A4 4 0 0 1 39 36 H38 A4 4 0 0 1 34 32 V27 A4 4 0 0 1 38 23 Z"/><path class="s" d="M9 23 H10 A4 4 0 0 1 14 27 V32 A4 4 0 0 1 10 36 H9 A4 4 0 0 1 5 32 V27 A4 4 0 0 1 9 23 Z"/><path d="M5 28 V23.5 A19 19 0 0 1 43 23.5 V36 A7.5 7.5 0 0 1 35.5 43.5 H27"/></g>`,
  glyph: `<g data-part="all"><path class="b" d="M38 23 H39 A4 4 0 0 1 43 27 V32 A4 4 0 0 1 39 36 H38 A4 4 0 0 1 34 32 V27 A4 4 0 0 1 38 23 Z"/><path class="b" d="M9 23 H10 A4 4 0 0 1 14 27 V32 A4 4 0 0 1 10 36 H9 A4 4 0 0 1 5 32 V27 A4 4 0 0 1 9 23 Z"/><path class="i" d="M5 28 V23.5 A19 19 0 0 1 43 23.5 V36 A7.5 7.5 0 0 1 35.5 43.5 H27"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><path d="M38 23 H39 A4 4 0 0 1 43 27 V32 A4 4 0 0 1 39 36 H38 A4 4 0 0 1 34 32 V27 A4 4 0 0 1 38 23 Z" fill="#16B8C4" stroke="#16B8C4"/><path d="M9 23 H10 A4 4 0 0 1 14 27 V32 A4 4 0 0 1 10 36 H9 A4 4 0 0 1 5 32 V27 A4 4 0 0 1 9 23 Z" fill="#16B8C4" stroke="#16B8C4"/><path d="M5 28 V23.5 A19 19 0 0 1 43 23.5 V36 A7.5 7.5 0 0 1 35.5 43.5 H27" fill="none" stroke="#16B8C4"/></g></g></svg>`,
  parts: {all: null},
  motion: [{verb: "ring", part: "all", pivot: [24, 6], amp: 6, cycles: 2, tone: "none", sfx: "greet"}],
};
