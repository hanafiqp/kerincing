// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartphone-heart-simple",
  label: "Smartphone heart simple",
  group: "Device actions",
  story: "Phone buzzes, heart beats",
  color: "#0EA5E9",
  accent: "#FF5C93",
  body: "glass",
  size: 0.5,
  simple: "smartphone-heart",
  line: `<g data-part="base"><path class="s n" d="M23.4 38.56 L15.72 38.56 L14.28 38.36 L12.94 37.77 L12.16 37.18 L11.51 36.46 L10.8 35.19 L10.53 34.25 L10.44 33.28 L10.44 9.52 L10.64 8.08 L11.23 6.74 L12.16 5.62 L12.94 5.03 L14.28 4.44 L15.72 4.24 L26.28 4.24 L27.72 4.44 L28.63 4.79 L29.46 5.31 L30.18 5.96 L30.77 6.74 L31.2 7.61 L31.47 8.55 L31.56 9.52 L31.56 24.87 L30.95 25.21 L29.62 25.66 L28.32 26.26 L27.14 27.08 L25.57 28.56 L24.32 30.33 L23.73 31.65 L23.16 33.72 L23.02 35.83 L23.3 37.89 Z"/><path d="M23.33 38.56 L15.72 38.56 L14.99 38.51 L14.28 38.36 L13.81 38.2 L13.15 37.89 L12.74 37.64 L12.16 37.18 L11.66 36.65 L11.36 36.26 L11.11 35.85 L10.8 35.19 L10.53 34.25 L10.44 33.28 L10.44 9.52 L10.49 8.79 L10.64 8.08 L10.89 7.39 L11.23 6.74 L11.51 6.34 L11.99 5.79 L12.35 5.46 L12.94 5.03 L13.37 4.79 L14.04 4.51 L14.75 4.33 L15.48 4.25 L26.77 4.26 L27.72 4.44 L28.41 4.69 L29.26 5.16 L29.84 5.62 L30.49 6.34 L31.01 7.17 L31.36 8.08 L31.54 9.03 L31.56 24.87"/><path d="M18.8 31.96 h4.4"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z"/><path class="ko i" d="M18.8 31.96 h4.4"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M18.8 31.96 h4.4" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
