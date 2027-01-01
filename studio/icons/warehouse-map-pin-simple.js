// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-map-pin-simple",
  label: "Warehouse map pin simple",
  group: "Building actions",
  story: "Shutter moves, pin lands",
  color: "#7C8DB5",
  body: "metal",
  size: 7,
  simple: "warehouse-map-pin",
  line: `<g data-part="base"><path class="liq" d="M3.84 36.8 L3.84 15.68 L21 6 L38.16 15.68 L38.16 21.39 M11.76 36.8 L11.76 21.84 L30.24 21.84 L30.24 22.84"/><path class="liq" d="M11.76 29.32 L24.25 29.32"/></g><g data-part="mark"><path class="liq" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  glyph: `<path class="gap b" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><path class="gap b" d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z"/><g data-part="base"><path class="i o" d="M3.84 36.8 V15.68 L21 6 L38.16 15.68 V36.8"/><path class="i o" d="M11.76 36.8 V21.84 H30.24 V36.8"/><path class="i o" d="M11.76 29.32 H30.24"/></g><g data-part="mark"><path class="i o" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M3.84 36.8 V15.68 L21 6 L38.16 15.68 V36.8" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M11.76 36.8 V21.84 H30.24 V36.8" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M11.76 29.32 H30.24" fill="none" stroke="#7C8DB5" stroke-width="4.8"/></g><g data-part="mark"><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><circle cx="36.5" cy="34.6" r="2" fill="#7C8DB5"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "drop", delay: 150}],
};
