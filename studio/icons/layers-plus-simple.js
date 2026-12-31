// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layers-plus-simple",
  label: "Layers plus simple",
  group: "Basic tools",
  story: "Sheets lift, plus spins in",
  color: "#10B981",
  accent: "#5B7CFF",
  body: "paper",
  size: 1,
  simple: "layers-plus",
  line: `<g data-part="top"><path class="s" d="M21 4.68 L37.72 13.48 L21 22.28 L4.28 13.48 Z"/></g><path d="M4.28 21.4 L21 30.2 L37.72 21.4"/><path d="M4.28 29.32 L21 38.12 L22.98 37.08"/><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="top"><path class="b" d="M21 4.68 L37.72 13.48 L21 22.28 L4.28 13.48 Z"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><path class="i" d="M4.28 21.4 L21 30.2 L37.72 21.4"/><path class="i" d="M4.28 29.32 L21 38.12 L37.72 29.32"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="top"><path d="M21 4.68 L37.72 13.48 L21 22.28 L4.28 13.48 Z" fill="#10B981" stroke="#10B981"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M4.28 21.4 L21 30.2 L37.72 21.4" fill="none" stroke="#10B981"/><path d="M4.28 29.32 L21 38.12 L37.72 29.32" fill="none" stroke="#10B981"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {top: null, mark: null},
  motion: [{verb: "slide", by: [0, -4], hold: 50, sfx: "touch", part: "top"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
