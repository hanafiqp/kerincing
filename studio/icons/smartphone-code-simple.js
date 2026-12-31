// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartphone-code-simple",
  label: "Smartphone code simple",
  group: "Device actions",
  story: "Phone buzzes, brackets type",
  color: "#0EA5E9",
  accent: "#B98CFF",
  body: "glass",
  size: 0.5,
  simple: "smartphone-code",
  line: `<g data-part="base"><path class="s n" d="M22.44 38.56 L15.72 38.56 L14.28 38.36 L12.94 37.77 L12.16 37.18 L11.51 36.46 L10.8 35.19 L10.53 34.25 L10.44 33.28 L10.44 9.52 L10.64 8.08 L11.23 6.74 L12.16 5.62 L12.94 5.03 L14.28 4.44 L15.72 4.24 L26.28 4.24 L27.72 4.44 L28.63 4.79 L29.46 5.31 L30.18 5.96 L30.77 6.74 L31.2 7.61 L31.47 8.55 L31.56 9.52 L31.56 24.87 L31.09 25.44 L30.46 25.65 L28.8 26.71 L26.64 29.15 L23.77 32.19 L22.9 33.43 L22.35 34.84 L22.18 35.58 L22.15 36.33 L22.16 37.08 L22.31 37.82 Z"/><path d="M22.35 38.56 L15.48 38.55 L14.75 38.47 L14.28 38.36 L13.81 38.2 L13.15 37.89 L12.74 37.64 L12.16 37.18 L11.66 36.65 L11.36 36.26 L10.99 35.63 L10.71 34.96 L10.49 34.01 L10.44 33.28 L10.44 9.52 L10.49 8.79 L10.71 7.84 L10.99 7.17 L11.36 6.54 L11.66 6.15 L12.16 5.62 L12.74 5.16 L13.15 4.91 L13.81 4.6 L14.28 4.44 L14.75 4.33 L15.48 4.25 L26.77 4.26 L27.72 4.44 L28.41 4.69 L29.26 5.16 L29.84 5.62 L30.49 6.34 L31.01 7.17 L31.36 8.08 L31.54 9.03 L31.56 25.11"/><path d="M18.8 31.96 h4.4"/></g><g data-part="mark"><path class="liq" d="M33 31.5 L28.5 36.5 L33 41.5 M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z"/><path class="ko i" d="M18.8 31.96 h4.4"/></g><path class="gap b" d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z"/><path class="gap i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="gap i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/><g data-part="mark"><path class="i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M18.8 31.96 h4.4" fill="none" stroke="#fff"/></g><path d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#B98CFF"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#B98CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", part: "base"}, {verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150}],
};
