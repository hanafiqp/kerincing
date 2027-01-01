// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-sync-simple",
  label: "Warehouse sync simple",
  group: "Building actions",
  story: "Shutter moves, arrows turn",
  color: "#7C8DB5",
  body: "metal",
  size: 7,
  simple: "warehouse-sync",
  line: `<g data-part="base"><path class="liq" d="M3.84 36.8 L3.84 15.68 L21 6 L38.16 15.68 L38.16 22.14 M11.76 36.8 L11.76 21.84 L26.99 21.84"/><path class="liq" d="M11.76 29.32 L23.5 29.32"/></g><g data-part="mark"><path class="liq" d="M44.2 35 A8 8 0 0 0 30 31.8 M28.8 38 A8 8 0 0 0 43 41.2 M30 27.6 V32.2 H34.6 M43 45.4 V40.8 H38.4"/></g>`,
  glyph: `<path class="gap b" d="M28.5 36.5 A8 8 0 1 1 44.5 36.5 A8 8 0 1 1 28.5 36.5 Z"/><path class="gap i" d="M44.2 35 A8 8 0 0 0 30 31.8"/><path class="gap i" d="M28.8 38 A8 8 0 0 0 43 41.2"/><path class="gap i" d="M30 27.6 V32.2 H34.6"/><path class="gap i" d="M43 45.4 V40.8 H38.4"/><g data-part="base"><path class="i o" d="M3.84 36.8 V15.68 L21 6 L38.16 15.68 V36.8"/><path class="i o" d="M11.76 36.8 V21.84 H30.24 V36.8"/><path class="i o" d="M11.76 29.32 H30.24"/></g><g data-part="mark"><path class="i o" d="M44.2 35 A8 8 0 0 0 30 31.8"/><path class="i o" d="M28.8 38 A8 8 0 0 0 43 41.2"/><path class="i o" d="M30 27.6 V32.2 H34.6"/><path class="i o" d="M43 45.4 V40.8 H38.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M28.5 36.5 A8 8 0 1 1 44.5 36.5 A8 8 0 1 1 28.5 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M44.2 35 A8 8 0 0 0 30 31.8" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M28.8 38 A8 8 0 0 0 43 41.2" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30 27.6 V32.2 H34.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M43 45.4 V40.8 H38.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M3.84 36.8 V15.68 L21 6 L38.16 15.68 V36.8" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M11.76 36.8 V21.84 H30.24 V36.8" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M11.76 29.32 H30.24" fill="none" stroke="#7C8DB5" stroke-width="4.8"/></g><g data-part="mark"><path d="M44.2 35 A8 8 0 0 0 30 31.8" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M28.8 38 A8 8 0 0 0 43 41.2" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M30 27.6 V32.2 H34.6" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M43 45.4 V40.8 H38.4" fill="none" stroke="#7C8DB5" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 760, sfx: "loop", delay: 150}],
};
