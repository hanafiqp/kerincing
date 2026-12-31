// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hotel-building-check-simple",
  label: "Hotel building check simple",
  group: "Stays",
  story: "Lift dings, check lands",
  color: "#8B5CF6",
  accent: "#2FC274",
  body: "stone",
  size: 7,
  simple: "hotel-building-check",
  line: `<g data-part="base"><path class="s n" d="M22.73 37.24 L6.92 37.24 L6.92 9.08 L7.04 8.17 L7.39 7.32 L7.95 6.59 L8.68 6.03 L9.53 5.68 L10.44 5.56 L32.02 5.59 L32.47 5.68 L33.32 6.03 L34.05 6.59 L34.61 7.32 L34.96 8.17 L35.08 9.08 L35.08 31.31 L34.92 31.8 L34.32 32.47 L34.04 32.51 L33.32 31.9 L31.8 31.03 L30.28 30.66 L29.51 30.61 L28.8 30.69 L27.34 31.02 L26.06 31.7 L25.43 32.11 L24.42 33.16 L23.41 35.08 L23.23 35.79 L23.2 36.5 Z"/><path d="M6.92 37.24 L6.93 8.84 L6.99 8.36 L7.21 7.68 L7.43 7.25 L7.87 6.68 L8.22 6.35 L8.82 5.95 L9.26 5.76 L9.72 5.63 L10.44 5.56 L31.8 5.57 L32.51 5.69 L33.18 5.95 L33.78 6.35 L34.13 6.68 L34.44 7.05 L34.79 7.68 L35.01 8.36 L35.07 8.84 L35.08 31.26 M3.4 37.24 L22.87 37.24"/><path d="M16.6 12.6 V23.16 M25.4 12.6 V23.16 M16.6 17.88 H25.4"/><path d="M17.48 37.24 L17.48 30.2 L24.52 30.2 L24.52 32.87"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24"/><path class="i" d="M3.4 37.24 H38.6"/><path class="ko i" d="M16.6 12.6 V23.16"/><path class="ko i" d="M25.4 12.6 V23.16"/><path class="ko i" d="M16.6 17.88 H25.4"/><path class="ko i" d="M17.48 37.24 V30.2 H24.52 V37.24"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M3.4 37.24 H38.6" fill="none" stroke="#8B5CF6"/><path d="M16.6 12.6 V23.16" fill="none" stroke="#fff"/><path d="M25.4 12.6 V23.16" fill="none" stroke="#fff"/><path d="M16.6 17.88 H25.4" fill="none" stroke="#fff"/><path d="M17.48 37.24 V30.2 H24.52 V37.24" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "bike-bell", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
