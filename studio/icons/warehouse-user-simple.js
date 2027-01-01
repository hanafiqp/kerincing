// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-user-simple",
  label: "Warehouse user simple",
  group: "Building actions",
  story: "Gets pressed",
  color: "#7C8DB5",
  body: "metal",
  size: 7,
  simple: "warehouse-user",
  line: `<g data-part="base"><path class="liq" d="M3.84 36.8 L3.84 15.68 L21 6 L38.16 15.68 L38.16 21.64 M11.76 36.8 L11.76 21.84 L30.24 21.84 L30.24 23.59"/><path class="liq" d="M11.76 29.32 L26.24 29.32"/></g><g data-part="mark"><path class="liq" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="base"><path class="i o" d="M3.84 36.8 V15.68 L21 6 L38.16 15.68 V36.8"/><path class="i o" d="M11.76 36.8 V21.84 H30.24 V36.8"/><path class="i o" d="M11.76 29.32 H30.24"/></g><g data-part="mark"><path class="i o" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i o" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M3.84 36.8 V15.68 L21 6 L38.16 15.68 V36.8" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M11.76 36.8 V21.84 H30.24 V36.8" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M11.76 29.32 H30.24" fill="none" stroke="#7C8DB5" stroke-width="4.8"/></g><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#7C8DB5" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}],
};
