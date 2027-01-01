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
  line: `<g data-part="base"><path class="s n" d="M29.74 28.48 L7.8 28.48 L7.31 28.45 L6.35 28.23 L5.46 27.81 L5.06 27.52 L4.69 27.19 L4.07 26.42 L3.65 25.53 L3.43 24.57 L3.43 13.03 L3.51 12.54 L3.84 11.61 L4.36 10.78 L5.06 10.08 L5.89 9.56 L6.35 9.37 L7.31 9.15 L7.8 9.12 L30.24 9.12 L30.73 9.15 L31.69 9.37 L32.58 9.79 L32.98 10.08 L33.35 10.41 L33.97 11.18 L34.39 12.07 L34.61 13.03 L34.64 23.12 L34.39 23.47 L33.3 24 L31.88 25.1 L30.96 26.31 L30.46 27.43 L30.22 28.33 Z"/><path d="M29.99 28.48 L7.55 28.47 L7.06 28.42 L6.35 28.23 L5.89 28.04 L5.25 27.67 L4.52 27.01 L3.95 26.21 L3.57 25.3 L3.41 24.33 L3.41 13.27 L3.51 12.54 L3.73 11.84 L4.07 11.18 L4.52 10.59 L5.06 10.08 L5.89 9.56 L6.82 9.23 L7.55 9.13 L30.24 9.12 L31.22 9.23 L31.92 9.45 L32.58 9.79 L32.98 10.08 L33.68 10.78 L33.97 11.18 L34.31 11.84 L34.58 12.78 L34.64 13.52 L34.64 23.34 M39.04 16.16 L39.04 21.44"/><path d="M10.88 16.16 V21.44"/><path d="M19.02 16.16 V21.44"/><path d="M27.16 16.16 V21.44"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 9.12 H30.24 A4.4 4.4 0 0 1 34.64 13.52 V24.08 A4.4 4.4 0 0 1 30.24 28.48 H7.8 A4.4 4.4 0 0 1 3.4 24.08 V13.52 A4.4 4.4 0 0 1 7.8 9.12 Z"/><path class="i" d="M39.04 16.16 V21.44"/><path class="ko i" d="M10.88 16.16 V21.44"/><path class="ko i" d="M19.02 16.16 V21.44"/><path class="ko i" d="M27.16 16.16 V21.44"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 9.12 H30.24 A4.4 4.4 0 0 1 34.64 13.52 V24.08 A4.4 4.4 0 0 1 30.24 28.48 H7.8 A4.4 4.4 0 0 1 3.4 24.08 V13.52 A4.4 4.4 0 0 1 7.8 9.12 Z" fill="#84CC16" stroke="#84CC16"/><path d="M39.04 16.16 V21.44" fill="none" stroke="#84CC16"/><path d="M10.88 16.16 V21.44" fill="none" stroke="#fff"/><path d="M19.02 16.16 V21.44" fill="none" stroke="#fff"/><path d="M27.16 16.16 V21.44" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "touch", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
