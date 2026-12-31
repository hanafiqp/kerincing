// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-bolt-simple",
  label: "Bell bolt simple",
  group: "Reminders",
  story: "Bell swings, bolt zaps",
  color: "#FFB020",
  accent: "#5B7CFF",
  body: "metal",
  size: 0.8,
  simple: "bell-bolt",
  line: `<g data-part="bell"><path class="s n" d="M32.79 24.82 L32.1 23.52 L32.09 16.61 L31.81 14.35 L31.46 13.08 L30.98 11.87 L30.37 10.75 L29.63 9.71 L28.48 8.47 L27.14 7.43 L25.61 6.6 L24.36 6.13 L22.55 5.72 L21.1 5.59 L19.61 5.62 L17.73 5.89 L16.84 6.13 L15.59 6.6 L14.43 7.2 L13.37 7.93 L12.72 8.47 L11.83 9.38 L11.06 10.39 L10.41 11.49 L9.61 13.5 L9.17 15.69 L9.1 17.08 L9.1 23.52 L4.96 31.34 L27.8 31.34 L29.16 29.81 L29.28 29.53 L30.08 28.67 L30.62 27.9 L32.63 25.45 Z"/><path d="M32.91 25.04 L32.1 23.52 L32.08 16.37 L31.93 14.99 L31.58 13.45 L31.29 12.62 L30.95 11.81 L30.55 11.05 L29.96 10.14 L29.44 9.47 L28.86 8.84 L28.24 8.26 L27.56 7.72 L26.65 7.13 L25.67 6.63 L24.62 6.21 L23.73 5.96 L22.57 5.72 L21.36 5.6 L20.35 5.58 L19.11 5.66 L18.15 5.8 L17.02 6.08 L15.94 6.45 L14.94 6.92 L14 7.48 L13.13 8.12 L12.34 8.84 L11.62 9.63 L10.76 10.86 L10.16 12.01 L9.62 13.45 L9.31 14.76 L9.15 15.9 L9.1 16.84 L9.1 23.52 L4.96 31.34 L27.8 31.34"/><path d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="bell"><path class="b" d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z"/><path class="i" d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bell"><path d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z" fill="#FFB020" stroke="#FFB020"/><path d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32" fill="none" stroke="#FFB020"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {bell: null, mark: null},
  motion: [{verb: "ring", part: "bell", pivot: [20.6, 7], amp: 9, cycles: 2, tone: "bell", pitch: 1180}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
