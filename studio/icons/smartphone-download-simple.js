// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartphone-download-simple",
  label: "Smartphone download simple",
  group: "Device actions",
  story: "Phone buzzes, arrow drops in",
  color: "#0EA5E9",
  accent: "#2FC274",
  body: "glass",
  size: 0.5,
  simple: "smartphone-download",
  line: `<g data-part="base"><path class="s n" d="M26.28 38.56 L15.72 38.56 L14.75 38.47 L13.37 38.01 L12.16 37.18 L11.51 36.46 L10.8 35.19 L10.53 34.25 L10.44 33.28 L10.46 9.03 L10.64 8.08 L10.99 7.17 L11.51 6.34 L12.54 5.31 L13.81 4.6 L15.23 4.26 L26.77 4.26 L28.19 4.6 L29.46 5.31 L30.49 6.34 L31.01 7.17 L31.47 8.55 L31.56 9.52 L31.56 23.38 L30.68 25.05 L30.14 26.78 L28.22 27.59 L27.16 28.47 L26.66 28.97 L25.91 30.15 L25.4 31.44 L25.24 32.83 L25.34 34.21 L25.81 35.54 L26.43 36.73 L27.36 37.74 Z"/><path d="M26.52 38.55 L15.72 38.56 L14.75 38.47 L14.28 38.36 L13.59 38.11 L13.15 37.89 L12.54 37.49 L12.16 37.18 L11.66 36.65 L11.36 36.26 L10.99 35.63 L10.8 35.19 L10.58 34.49 L10.49 34.01 L10.44 33.28 L10.44 9.52 L10.49 8.79 L10.71 7.84 L10.99 7.17 L11.36 6.54 L11.82 5.96 L12.35 5.46 L12.94 5.03 L13.59 4.69 L14.28 4.44 L14.99 4.29 L15.72 4.24 L26.77 4.26 L27.49 4.38 L28.19 4.6 L28.85 4.91 L29.46 5.31 L30.18 5.96 L30.77 6.74 L31.2 7.61 L31.36 8.08 L31.51 8.79 L31.56 9.52 L31.56 23.38"/><path d="M18.8 31.96 h4.4"/></g><g data-part="mark"><path class="liq" d="M36.5 27.6 V37.4 M31.6 33 L36.5 37.9 L41.4 33 M29.3 44.4 H43.7"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z"/><path class="ko i" d="M18.8 31.96 h4.4"/></g><path class="gap i" d="M36.5 27.6 V37.4"/><path class="gap i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="gap i" d="M29.3 44.4 H43.7"/><g data-part="mark"><path class="i" d="M36.5 27.6 V37.4"/><path class="i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="i" d="M29.3 44.4 H43.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M18.8 31.96 h4.4" fill="none" stroke="#fff"/></g><path d="M36.5 27.6 V37.4" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 27.6 V37.4" fill="none" stroke="#2FC274"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#2FC274"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", part: "base"}, {verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150}],
};
