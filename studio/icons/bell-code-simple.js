// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-code-simple",
  label: "Bell code simple",
  group: "Reminders",
  story: "Bell swings, brackets type",
  color: "#FFB020",
  accent: "#B98CFF",
  body: "metal",
  size: 0.8,
  simple: "bell-code",
  line: `<g data-part="bell"><path class="s n" d="M32.79 24.82 L32.1 23.52 L32.09 16.61 L31.97 15.24 L31.59 13.5 L30.98 11.87 L29.89 10.04 L28.79 8.76 L27.49 7.67 L26.4 6.99 L25.61 6.6 L24.36 6.13 L23.47 5.89 L22.08 5.66 L21.1 5.59 L19.12 5.66 L18.18 5.8 L16.84 6.13 L16 6.43 L14.8 6.99 L14.06 7.43 L13.04 8.19 L12.41 8.76 L11.57 9.71 L10.62 11.11 L10.05 12.27 L9.61 13.5 L9.3 14.79 L9.11 16.61 L9.1 23.52 L4.96 31.34 L24.32 31.34 L24.87 31.1 L27.76 27.88 L28 27.51 L28.93 26.62 L30.38 25.69 L31.19 25.4 L32.47 25.22 Z"/><path d="M32.91 25.04 L32.1 23.52 L32.08 16.37 L31.93 14.99 L31.64 13.67 L31.13 12.21 L30.44 10.86 L29.96 10.14 L29.44 9.47 L28.4 8.4 L27.56 7.72 L26.84 7.24 L25.87 6.72 L25.05 6.37 L23.96 6.01 L23.05 5.8 L22.09 5.66 L21.11 5.59 L20.09 5.59 L19.11 5.66 L18.15 5.8 L17.02 6.08 L16.15 6.37 L15.33 6.72 L14.55 7.13 L13.64 7.72 L12.49 8.69 L11.9 9.31 L11.36 9.97 L10.88 10.68 L10.45 11.43 L9.83 12.82 L9.56 13.67 L9.35 14.54 L9.13 16.14 L9.1 23.52 L4.96 31.34 L24.32 31.34"/><path d="M16 37.32 L16.52 38.09 L17.15 38.73 L17.89 39.23 L18.71 39.6 L19.86 39.86 L20.85 39.9 L21.81 39.78 L22.7 39.52"/></g><g data-part="mark"><path class="liq" d="M33 31.5 L28.5 36.5 L33 41.5 M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  glyph: `<g data-part="bell"><path class="b" d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z"/><path class="i" d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32"/></g><path class="gap b" d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z"/><path class="gap i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="gap i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/><g data-part="mark"><path class="i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bell"><path d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z" fill="#FFB020" stroke="#FFB020"/><path d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32" fill="none" stroke="#FFB020"/></g><path d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#B98CFF"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#B98CFF"/></g></g></svg>`,
  parts: {bell: null, mark: null},
  motion: [{verb: "ring", part: "bell", pivot: [20.6, 7], amp: 9, cycles: 2, tone: "bell", pitch: 1180}, {verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150}],
};
