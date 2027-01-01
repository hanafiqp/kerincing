// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartphone-check-simple",
  label: "Smartphone check simple",
  group: "Basic devices",
  story: "Phone buzzes, check lands",
  color: "#0EA5E9",
  accent: "#2FC274",
  body: "plastic",
  size: 0.5,
  simple: "smartphone-check",
  line: `<g data-part="base"><path class="s n" d="M22.92 38.56 L15.72 38.56 L14.28 38.36 L12.94 37.77 L12.16 37.18 L11.51 36.46 L10.8 35.19 L10.53 34.25 L10.44 33.28 L10.44 9.52 L10.64 8.08 L11.23 6.74 L12.16 5.62 L12.94 5.03 L13.81 4.6 L14.75 4.33 L15.72 4.24 L26.28 4.24 L27.72 4.44 L28.63 4.79 L29.46 5.31 L30.49 6.34 L31.2 7.61 L31.47 8.55 L31.56 9.52 L31.56 30.8 L31.21 30.88 L30.03 30.64 L29.48 30.65 L27.8 30.87 L26.75 31.24 L26.27 31.51 L25.79 31.8 L24.96 32.51 L24.27 33.34 L23.74 34.29 L23.38 35.3 L23.23 35.83 L23.1 36.9 L23.12 37.44 L23.26 37.97 Z"/><path d="M23.09 38.56 L15.72 38.56 L14.99 38.51 L14.28 38.36 L13.81 38.2 L13.15 37.89 L12.74 37.64 L12.16 37.18 L11.66 36.65 L11.36 36.26 L10.99 35.63 L10.71 34.96 L10.49 34.01 L10.44 33.28 L10.45 9.28 L10.58 8.31 L10.89 7.39 L11.11 6.95 L11.51 6.34 L12.16 5.62 L12.94 5.03 L13.59 4.69 L14.51 4.38 L15.23 4.26 L26.52 4.25 L27.01 4.29 L27.72 4.44 L28.63 4.79 L29.26 5.16 L29.65 5.46 L30.01 5.79 L30.49 6.34 L30.89 6.95 L31.2 7.61 L31.47 8.55 L31.55 9.28 L31.56 30.8"/><path d="M18.8 31.96 h4.4"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z"/><path class="ko i" d="M18.8 31.96 h4.4"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M18.8 31.96 h4.4" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 24], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", style: "rattle", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
