// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-heart-simple",
  label: "Bell heart simple",
  group: "Alerts & status",
  story: "Bell swings, heart beats",
  color: "#FFB020",
  accent: "#FF5C93",
  body: "metal",
  size: 0.8,
  simple: "bell-heart",
  line: `<g data-part="bell"><path class="s n" d="M32.79 24.82 L32.1 23.52 L32.09 16.61 L31.81 14.35 L31.46 13.08 L30.98 11.87 L30.14 10.39 L29.37 9.38 L28.16 8.19 L26.77 7.2 L25.2 6.43 L23.47 5.89 L21.59 5.62 L20.1 5.59 L18.18 5.8 L16.41 6.27 L15.59 6.6 L14.43 7.2 L13.71 7.67 L12.72 8.47 L12.12 9.07 L11.31 10.04 L10.22 11.87 L9.49 13.92 L9.17 15.69 L9.1 17.08 L9.1 23.52 L4.96 31.34 L23.83 31.34 L24.31 30.54 L24.47 30.08 L25.27 28.93 L25.87 28.2 L26.26 27.92 L27.28 26.96 L28.06 26.45 L29.71 25.61 L30.61 25.36 L31.02 25.17 L32.38 24.98 Z"/><path d="M32.79 24.82 L32.1 23.52 L32.09 16.61 L31.97 15.22 L31.7 13.88 L31.21 12.41 L30.85 11.62 L30.44 10.86 L29.96 10.14 L29.44 9.47 L28.4 8.4 L27.56 7.72 L26.84 7.24 L25.87 6.72 L25.05 6.37 L23.96 6.01 L23.05 5.8 L22.09 5.66 L21.11 5.59 L20.09 5.59 L19.11 5.66 L18.15 5.8 L17.02 6.08 L16.15 6.37 L15.33 6.72 L14.55 7.13 L13.64 7.72 L12.49 8.69 L11.9 9.31 L11.36 9.97 L10.88 10.68 L10.45 11.43 L9.83 12.82 L9.56 13.67 L9.35 14.54 L9.13 16.14 L9.1 23.52 L4.96 31.34 L23.83 31.34"/><path d="M16 37.32 L16.52 38.09 L16.82 38.42 L17.33 38.87 L17.69 39.12 L18.29 39.43 L19.16 39.73 L20.35 39.9 L21.58 39.82 L22.49 39.6 L22.91 39.43 L23.51 39.12"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="bell"><path class="b" d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z"/><path class="i" d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bell"><path d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z" fill="#FFB020" stroke="#FFB020"/><path d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32" fill="none" stroke="#FFB020"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {bell: null, mark: null},
  motion: [{verb: "ring", part: "bell", pivot: [20.6, 7], amp: 9, cycles: 2, tone: "bell", pitch: 1180}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
