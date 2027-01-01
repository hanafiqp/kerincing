// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-settings-simple",
  label: "Warehouse settings simple",
  group: "Building actions",
  story: "Shutter moves, gear turns",
  color: "#7C8DB5",
  body: "metal",
  size: 7,
  simple: "warehouse-settings",
  line: `<g data-part="base"><path class="liq" d="M3.84 36.8 L3.84 15.68 L21 6 L38.16 15.68 L38.16 21.15 M11.76 36.8 L11.76 21.84 L30.24 21.84 L30.24 23.09"/><path class="liq" d="M11.76 29.32 L23 29.32"/></g><g data-part="mark"><path class="liq" d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z"/></g>`,
  glyph: `<path class="gap b" d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z"/><g data-part="base"><path class="i o" d="M3.84 36.8 V15.68 L21 6 L38.16 15.68 V36.8"/><path class="i o" d="M11.76 36.8 V21.84 H30.24 V36.8"/><path class="i o" d="M11.76 29.32 H30.24"/></g><g data-part="mark"><path class="i o" d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M3.84 36.8 V15.68 L21 6 L38.16 15.68 V36.8" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M11.76 36.8 V21.84 H30.24 V36.8" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M11.76 29.32 H30.24" fill="none" stroke="#7C8DB5" stroke-width="4.8"/></g><g data-part="mark"><path d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z" fill="none" stroke="#7C8DB5" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 900, sfx: "cog", delay: 150}],
};
