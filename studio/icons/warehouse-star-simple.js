// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-star-simple",
  label: "Warehouse star simple",
  group: "Building actions",
  story: "Shutter moves, star twirls",
  color: "#7C8DB5",
  body: "metal",
  size: 7,
  simple: "warehouse-star",
  line: `<g data-part="base"><path class="liq" d="M3.84 36.8 L3.84 15.68 L21 6 L38.16 15.68 L38.16 22.39 M11.76 36.8 L11.76 21.84 L30.24 21.84 L30.24 26.83"/><path class="liq" d="M11.76 29.32 L24.5 29.32"/></g><g data-part="mark"><path class="liq" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="base"><path class="i o" d="M3.84 36.8 V15.68 L21 6 L38.16 15.68 V36.8"/><path class="i o" d="M11.76 36.8 V21.84 H30.24 V36.8"/><path class="i o" d="M11.76 29.32 H30.24"/></g><g data-part="mark"><path class="i o" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M3.84 36.8 V15.68 L21 6 L38.16 15.68 V36.8" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M11.76 36.8 V21.84 H30.24 V36.8" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M11.76 29.32 H30.24" fill="none" stroke="#7C8DB5" stroke-width="4.8"/></g><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#7C8DB5" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
