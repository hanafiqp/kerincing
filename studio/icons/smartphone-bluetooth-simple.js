// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartphone-bluetooth-simple",
  label: "Smartphone bluetooth simple",
  group: "Device actions",
  story: "Phone buzzes, rune pulses",
  color: "#0EA5E9",
  accent: "#FFC83D",
  body: "glass",
  size: 0.5,
  simple: "smartphone-bluetooth",
  line: `<g data-part="base"><path class="s n" d="M25.32 38.56 L15.72 38.56 L14.75 38.47 L13.37 38.01 L12.16 37.18 L11.51 36.46 L10.8 35.19 L10.53 34.25 L10.44 33.28 L10.44 9.52 L10.53 8.55 L10.99 7.17 L11.51 6.34 L12.16 5.62 L13.37 4.79 L14.28 4.44 L15.23 4.26 L26.77 4.26 L28.19 4.6 L29.46 5.31 L30.49 6.34 L31.2 7.61 L31.47 8.55 L31.56 9.52 L31.56 23.38 L30.26 25.78 L28.87 26.22 L27.64 26.99 L26.63 28.03 L25.84 29.24 L25.36 30.61 L25.24 32.07 L25.4 33.5 L25.92 34.88 L26.25 35.51 L26.71 36.1 L27 36.64 L26.08 37.82 Z"/><path d="M25.54 38.56 L15.72 38.56 L14.75 38.47 L14.28 38.36 L13.59 38.11 L13.15 37.89 L12.54 37.49 L12.16 37.18 L11.66 36.65 L11.36 36.26 L10.99 35.63 L10.8 35.19 L10.58 34.49 L10.49 34.01 L10.44 33.28 L10.44 9.52 L10.53 8.55 L10.8 7.61 L11.11 6.95 L11.51 6.34 L11.99 5.79 L12.35 5.46 L12.94 5.03 L13.59 4.69 L14.28 4.44 L14.99 4.29 L15.72 4.24 L26.77 4.26 L27.49 4.38 L28.19 4.6 L28.85 4.91 L29.46 5.31 L30.18 5.96 L30.77 6.74 L31.2 7.61 L31.36 8.08 L31.51 8.79 L31.56 9.52 L31.56 23.38"/><path d="M18.8 31.96 h4.4"/></g><g data-part="mark"><path class="liq" d="M31.6 32 L41.4 41 L36.5 45.4 V27.6 L41.4 32 L31.6 41"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z"/><path class="ko i" d="M18.8 31.96 h4.4"/></g><path class="gap i" d="M31.6 32 L41.4 41 L36.5 45.4 V27.6 L41.4 32 L31.6 41"/><g data-part="mark"><path class="i" d="M31.6 32 L41.4 41 L36.5 45.4 V27.6 L41.4 32 L31.6 41"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 4.24 H26.28 A5.28 5.28 0 0 1 31.56 9.52 V33.28 A5.28 5.28 0 0 1 26.28 38.56 H15.72 A5.28 5.28 0 0 1 10.44 33.28 V9.52 A5.28 5.28 0 0 1 15.72 4.24 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M18.8 31.96 h4.4" fill="none" stroke="#fff"/></g><path d="M31.6 32 L41.4 41 L36.5 45.4 V27.6 L41.4 32 L31.6 41" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.6 32 L41.4 41 L36.5 45.4 V27.6 L41.4 32 L31.6 41" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", part: "base"}, {part: "mark", verb: "pop", scale: 1.3, beats: 2, gap: 160, sfx: "connect", delay: 150}],
};
