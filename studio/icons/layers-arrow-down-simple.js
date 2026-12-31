// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layers-arrow-down-simple",
  label: "Layers arrow down simple",
  group: "Basic tools",
  story: "Sheets lift, arrow darts",
  color: "#10B981",
  accent: "#FF8F4A",
  body: "paper",
  size: 1,
  simple: "layers-arrow-down",
  line: `<g data-part="top"><path class="s" d="M21 4.68 L37.72 13.48 L21 22.28 L4.28 13.48 Z"/></g><path d="M4.28 21.4 L21 30.2 L32 24.41 M35.3 22.67 L37.72 21.4"/><path d="M4.28 29.32 L21 38.12 L24.08 36.5"/><g data-part="mark"><path class="liq" d="M36.5 29 V43 M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  glyph: `<g data-part="top"><path class="b" d="M21 4.68 L37.72 13.48 L21 22.28 L4.28 13.48 Z"/></g><path class="gap i" d="M36.5 29 V43"/><path class="gap i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/><path class="i" d="M4.28 21.4 L21 30.2 L37.72 21.4"/><path class="i" d="M4.28 29.32 L21 38.12 L37.72 29.32"/><g data-part="mark"><path class="i" d="M36.5 29 V43"/><path class="i" d="M30.5 37.5 L36.5 43.5 L42.5 37.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="top"><path d="M21 4.68 L37.72 13.48 L21 22.28 L4.28 13.48 Z" fill="#10B981" stroke="#10B981"/></g><path d="M36.5 29 V43" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M4.28 21.4 L21 30.2 L37.72 21.4" fill="none" stroke="#10B981"/><path d="M4.28 29.32 L21 38.12 L37.72 29.32" fill="none" stroke="#10B981"/><g data-part="mark"><path d="M36.5 29 V43" fill="none" stroke="#FF8F4A"/><path d="M30.5 37.5 L36.5 43.5 L42.5 37.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {top: null, mark: null},
  motion: [{verb: "slide", by: [0, -4], hold: 50, sfx: "touch", part: "top"}, {part: "mark", verb: "slide", by: [0, 3.4], hold: 70, sfx: "fall", delay: 150}],
};
