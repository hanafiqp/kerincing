// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "medal-simple",
  label: "Medal simple",
  group: "Celebration",
  story: "Medal swings proudly on its ribbon",
  color: "#FF9F1C",
  simple: "medal",
  line: `<g data-part="medal"><g data-part="disc"><path class="s" d="M36 31.5 A12 12 0 0 1 24 43.5 A12 12 0 0 1 12 31.5 A12 12 0 0 1 24 19.5 A12 12 0 0 1 36 31.5 Z"/><path d="M21.2 29 L25 26.8 V36.5"/></g><path d="M18 21 L9.5 5 H19 L24 14 L29 5 H38.5 L30 21"/></g>`,
  glyph: `<g data-part="medal"><g data-part="disc"><path class="b" d="M36 31.5 A12 12 0 0 1 24 43.5 A12 12 0 0 1 12 31.5 A12 12 0 0 1 24 19.5 A12 12 0 0 1 36 31.5 Z"/><path class="ko i" d="M21.2 29 L25 26.8 V36.5"/></g><path class="i" d="M18 21 L9.5 5 H19 L24 14 L29 5 H38.5 L30 21"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="medal"><g data-part="disc"><path d="M36 31.5 A12 12 0 0 1 24 43.5 A12 12 0 0 1 12 31.5 A12 12 0 0 1 24 19.5 A12 12 0 0 1 36 31.5 Z" fill="#FF9F1C" stroke="#FF9F1C"/><path d="M21.2 29 L25 26.8 V36.5" fill="none" stroke="#fff"/></g><path d="M18 21 L9.5 5 H19 L24 14 L29 5 H38.5 L30 21" fill="none" stroke="#FF9F1C"/></g></g></svg>`,
  parts: {medal: null, disc: "medal"},
  motion: [{verb: "ring", part: "medal", pivot: [24, 4], style: "swing", amp: 7, cycles: 3, tone: "tick", lag: {part: "disc", pivot: [24, 22], amp: 12}}],
};
