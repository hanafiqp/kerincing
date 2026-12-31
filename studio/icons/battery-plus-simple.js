// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "battery-plus-simple",
  label: "Battery plus simple",
  group: "Basic devices",
  story: "Battery drops, plus spins in",
  color: "#84CC16",
  accent: "#5B7CFF",
  body: "plastic",
  size: 0.7,
  simple: "battery-plus",
  line: `<g data-part="base"><path class="s n" d="M25.75 31.08 L7.31 31.05 L6.82 30.97 L5.89 30.64 L5.46 30.41 L4.69 29.79 L4.07 29.02 L3.84 28.59 L3.51 27.66 L3.43 27.17 L3.43 15.63 L3.51 15.14 L3.84 14.21 L4.07 13.78 L4.69 13.01 L5.06 12.68 L5.89 12.16 L6.82 11.83 L7.8 11.72 L30.24 11.72 L30.73 11.75 L31.69 11.97 L32.58 12.39 L33.35 13.01 L33.97 13.78 L34.2 14.21 L34.39 14.67 L34.61 15.63 L34.64 23.32 L33.24 24.02 L32.42 24.69 L31.34 25.78 L30.78 26.64 L30.56 27.12 L30.28 28.17 L30.12 29.2 L30.11 29.74 L30 30.13 L28.92 30.14 L27.88 30.33 L26.44 30.93 Z"/><path d="M26 31.08 L7.55 31.07 L6.82 30.97 L6.12 30.75 L5.46 30.41 L4.87 29.96 L4.21 29.23 L3.73 28.36 L3.51 27.66 L3.4 26.68 L3.43 15.63 L3.57 14.9 L3.95 13.99 L4.36 13.38 L4.87 12.84 L5.46 12.39 L6.12 12.05 L6.82 11.83 L7.55 11.73 L30.24 11.72 L30.98 11.78 L31.69 11.97 L32.58 12.39 L33.17 12.84 L33.52 13.19 L34.09 13.99 L34.47 14.9 L34.61 15.63 L34.64 16.12 L34.64 23.24 M39.04 18.76 L39.04 23.56"/><path d="M10.88 18.76 V24.04"/><path d="M19.02 18.76 V24.04"/><path d="M27.16 18.76 V24.04"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 11.72 H30.24 A4.4 4.4 0 0 1 34.64 16.12 V26.68 A4.4 4.4 0 0 1 30.24 31.08 H7.8 A4.4 4.4 0 0 1 3.4 26.68 V16.12 A4.4 4.4 0 0 1 7.8 11.72 Z"/><path class="i" d="M39.04 18.76 V24.04"/><path class="ko i" d="M10.88 18.76 V24.04"/><path class="ko i" d="M19.02 18.76 V24.04"/><path class="ko i" d="M27.16 18.76 V24.04"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 11.72 H30.24 A4.4 4.4 0 0 1 34.64 16.12 V26.68 A4.4 4.4 0 0 1 30.24 31.08 H7.8 A4.4 4.4 0 0 1 3.4 26.68 V16.12 A4.4 4.4 0 0 1 7.8 11.72 Z" fill="#84CC16" stroke="#84CC16"/><path d="M39.04 18.76 V24.04" fill="none" stroke="#84CC16"/><path d="M10.88 18.76 V24.04" fill="none" stroke="#fff"/><path d="M19.02 18.76 V24.04" fill="none" stroke="#fff"/><path d="M27.16 18.76 V24.04" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "touch", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
