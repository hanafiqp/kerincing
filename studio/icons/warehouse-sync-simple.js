// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "warehouse-sync-simple",
  label: "Warehouse sync simple",
  group: "Building actions",
  story: "Shutter moves, arrows turn",
  color: "#7C8DB5",
  accent: "#16C1C8",
  body: "metal",
  size: 7,
  simple: "warehouse-sync",
  line: `<g data-part="base"><path class="s n" d="M21.75 38.2 L3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 21.99 L37.1 22.21 L36.07 22.21 L34.02 22.42 L31.53 21.4 L30.23 21.24 L28.97 21.37 L27.75 21.69 L26.59 22.2 L24.78 23.91 L24.2 25.06 L23.8 26.29 L23.67 27.63 L23.6 30.09 L22.91 32.04 L22.41 34.04 L22.21 36.08 L22.21 37.11 Z"/><path d="M3.84 38.2 L3.84 17.08 L21 7.4 L38.16 17.08 L38.16 22.05 M11.76 38.2 L11.76 23.24 L25.25 23.24"/><path d="M11.76 30.72 L23.25 30.72"/></g><g data-part="mark"><path class="liq" d="M44.2 35 A8 8 0 0 0 30 31.8 M28.8 38 A8 8 0 0 0 43 41.2 M30 27.6 V32.2 H34.6 M43 45.4 V40.8 H38.4"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z"/><path class="ko i" d="M11.76 38.2 V23.24 H30.24 V38.2"/><path class="ko i" d="M11.76 30.72 H30.24"/></g><path class="gap b" d="M28.5 36.5 A8 8 0 1 1 44.5 36.5 A8 8 0 1 1 28.5 36.5 Z"/><path class="gap i" d="M44.2 35 A8 8 0 0 0 30 31.8"/><path class="gap i" d="M28.8 38 A8 8 0 0 0 43 41.2"/><path class="gap i" d="M30 27.6 V32.2 H34.6"/><path class="gap i" d="M43 45.4 V40.8 H38.4"/><g data-part="mark"><path class="i" d="M44.2 35 A8 8 0 0 0 30 31.8"/><path class="i" d="M28.8 38 A8 8 0 0 0 43 41.2"/><path class="i" d="M30 27.6 V32.2 H34.6"/><path class="i" d="M43 45.4 V40.8 H38.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 38.2 V17.08 L21 7.4 L38.16 17.08 V38.2 Z" fill="#7C8DB5" stroke="#7C8DB5"/><path d="M11.76 38.2 V23.24 H30.24 V38.2" fill="none" stroke="#fff"/><path d="M11.76 30.72 H30.24" fill="none" stroke="#fff"/></g><path d="M28.5 36.5 A8 8 0 1 1 44.5 36.5 A8 8 0 1 1 28.5 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M44.2 35 A8 8 0 0 0 30 31.8" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M28.8 38 A8 8 0 0 0 43 41.2" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30 27.6 V32.2 H34.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M43 45.4 V40.8 H38.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44.2 35 A8 8 0 0 0 30 31.8" fill="none" stroke="#16C1C8"/><path d="M28.8 38 A8 8 0 0 0 43 41.2" fill="none" stroke="#16C1C8"/><path d="M30 27.6 V32.2 H34.6" fill="none" stroke="#16C1C8"/><path d="M43 45.4 V40.8 H38.4" fill="none" stroke="#16C1C8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "latch", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 760, sfx: "loop", delay: 150}],
};
