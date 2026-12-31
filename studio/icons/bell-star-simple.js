// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-star-simple",
  label: "Bell star simple",
  group: "Reminders",
  story: "Bell swings, star twirls",
  color: "#FFB020",
  accent: "#5B7CFF",
  body: "metal",
  size: 0.8,
  simple: "bell-star",
  line: `<g data-part="bell"><path class="s n" d="M32.1 23.52 L32.07 16.15 L31.81 14.35 L31.31 12.67 L30.37 10.75 L29.08 9.07 L28.16 8.19 L27.49 7.67 L26.4 6.99 L25.61 6.6 L24.36 6.13 L23.02 5.8 L21.59 5.62 L20.6 5.58 L19.61 5.62 L18.18 5.8 L16.84 6.13 L15.59 6.6 L14.8 6.99 L13.71 7.67 L12.72 8.47 L11.83 9.38 L11.06 10.39 L10.41 11.49 L9.61 13.5 L9.23 15.24 L9.11 16.61 L9.1 23.52 L4.96 31.34 L22.83 31.34 L24.24 29.75 L25.08 29.11 L26.02 28.61 L27.05 28.27 L29.58 27.88 L29.88 27.64 L30.69 25.91 L31.52 24.62 L31.87 24.26 Z"/><path d="M32.22 23.74 L32.1 23.52 L32.08 16.37 L31.97 15.22 L31.7 13.88 L31.44 13.03 L31.13 12.21 L30.75 11.43 L30.32 10.68 L29.84 9.97 L29.3 9.31 L28.71 8.69 L28.07 8.12 L27.2 7.48 L26.46 7.02 L25.46 6.54 L24.62 6.21 L23.51 5.9 L22.57 5.72 L21.61 5.62 L20.6 5.58 L19.59 5.62 L18.63 5.72 L17.69 5.9 L16.58 6.21 L15.74 6.54 L14.74 7.02 L14 7.48 L13.13 8.12 L12.04 9.15 L11.11 10.32 L10.35 11.62 L9.76 13.03 L9.35 14.54 L9.13 16.14 L9.1 23.52 L4.96 31.34 L22.83 31.34"/><path d="M16 37.32 L16.52 38.09 L16.82 38.42 L17.33 38.87 L17.69 39.12 L18.29 39.43 L18.93 39.67 L19.39 39.78 L20.6 39.9 L21.81 39.78 L22.7 39.52 L23.31 39.23 L23.69 39"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="bell"><path class="b" d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z"/><path class="i" d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bell"><path d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z" fill="#FFB020" stroke="#FFB020"/><path d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32" fill="none" stroke="#FFB020"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {bell: null, mark: null},
  motion: [{verb: "ring", part: "bell", pivot: [20.6, 7], amp: 9, cycles: 2, tone: "bell", pitch: 1180}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
