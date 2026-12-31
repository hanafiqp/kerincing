// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartphone-minus-simple",
  label: "Smartphone minus simple",
  group: "Device actions",
  story: "Phone buzzes, minus slides",
  color: "#0EA5E9",
  accent: "#FF8F4A",
  body: "glass",
  size: 0.5,
  simple: "smartphone-minus",
  line: `<g data-part="base"><path class="s n" d="M23.4 38.56 L15.72 38.56 L14.28 38.36 L12.94 37.77 L12.16 37.18 L11.51 36.46 L10.8 35.19 L10.53 34.25 L10.44 33.28 L10.44 9.52 L10.64 8.08 L11.23 6.74 L12.16 5.62 L12.94 5.03 L14.28 4.44 L15.72 4.24 L26.28 4.24 L27.72 4.44 L28.63 4.79 L29.46 5.31 L30.18 5.96 L30.77 6.74 L31.2 7.61 L31.47 8.55 L31.56 9.52 L31.56 29.82 L31.34 30.12 L29.18 30.13 L27.42 30.48 L26.31 30.96 L25.81 31.27 L24.93 32.05 L24.2 32.96 L23.64 33.99 L23.27 35.1 L23.2 36.25 L23.28 37.99 Z"/><path d="M23.33 38.56 L15.72 38.56 L14.99 38.51 L14.28 38.36 L13.81 38.2 L13.15 37.89 L12.74 37.64 L12.16 37.18 L11.66 36.65 L11.36 36.26 L10.99 35.63 L10.71 34.96 L10.49 34.01 L10.44 33.28 L10.45 9.28 L10.58 8.31 L10.89 7.39 L11.36 6.54 L11.99 5.79 L12.74 5.16 L13.37 4.79 L14.28 4.44 L15.23 4.26 L26.28 4.24 L27.01 4.29 L27.49 4.38 L28.19 4.6 L28.63 4.79 L29.46 5.31 L30.01 5.79 L30.34 6.15 L30.77 6.74 L31.2 7.61 L31.47 8.55 L31.55 9.28 L31.56 30.06"/><path d="M18.8 31.96 h4.4"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z"/><path class="ko i" d="M18.8 31.96 h4.4"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M18.8 31.96 h4.4" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
