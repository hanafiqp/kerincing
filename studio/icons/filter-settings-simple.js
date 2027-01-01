// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "filter-settings-simple",
  label: "Filter settings simple",
  group: "Lists & layers",
  story: "Funnel shakes, gear turns",
  color: "#B565F2",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.8,
  simple: "filter-settings",
  line: `<g data-part="funnel"><path class="s n" d="M21.63 34.51 L17.04 31.96 L17.04 22.28 L4.72 7.32 L37.28 7.32 L24.96 22.28 L24.96 26.16 L24.86 26.57 L24.71 26.91 L24.26 27.49 L24.13 27.84 L23.36 29.06 L22.86 30.02 L22.62 30.3 L22.34 30.97 L22.12 31.28 L21.78 32.7 L21.72 33.43 L21.78 34.17 Z"/><path d="M21.75 34.58 L17.04 31.96 L17.04 22.28 L4.72 7.32 L37.28 7.32 L24.96 22.28 L24.96 26.23"/></g><g data-part="mark"><path class="s ac" d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z"/></g>`,
  glyph: `<g data-part="funnel"><path class="b" d="M4.72 7.32 H37.28 L24.96 22.28 V36.36 L17.04 31.96 V22.28 Z"/></g><path class="gap b" d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z"/><g data-part="mark"><path class="i" d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="funnel"><path d="M4.72 7.32 H37.28 L24.96 22.28 V36.36 L17.04 31.96 V22.28 Z" fill="#B565F2" stroke="#B565F2"/></g><path d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {funnel: null, mark: null},
  motion: [{verb: "ring", pivot: [21, 32.8], amp: 5, cycles: 3, tone: "none", sfx: "rattle", style: "rattle", part: "funnel"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 900, sfx: "cog", delay: 150}],
};
