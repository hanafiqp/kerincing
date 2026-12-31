// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-plus-simple",
  label: "Bell plus simple",
  group: "Alerts & status",
  story: "Bell swings, plus spins in",
  color: "#FFB020",
  accent: "#5B7CFF",
  body: "metal",
  size: 0.8,
  simple: "bell-plus",
  line: `<g data-part="bell"><path class="s n" d="M32.56 24.39 L32.1 23.52 L32.09 16.61 L31.97 15.24 L31.59 13.5 L30.98 11.87 L29.89 10.04 L28.79 8.76 L27.49 7.67 L26.4 6.99 L25.61 6.6 L24.36 6.13 L23.47 5.89 L22.08 5.66 L21.1 5.59 L19.12 5.66 L17.28 6 L16.41 6.27 L15.19 6.79 L14.43 7.2 L13.37 7.93 L12.72 8.47 L11.83 9.38 L11.06 10.39 L10.22 11.87 L9.61 13.5 L9.3 14.79 L9.11 16.61 L9.1 23.52 L4.96 31.34 L25.32 31.34 L25.95 31.21 L27.12 30.56 L27.57 30.43 L28.9 30.15 L29.84 30.15 L30.13 30 L30.17 28.63 L30.25 28.18 L30.36 27.74 L30.86 26.48 L31.64 25.42 L32.24 24.75 Z"/><path d="M32.56 24.39 L32.1 23.52 L32.08 16.37 L31.93 14.99 L31.58 13.45 L31.29 12.62 L30.95 11.81 L30.55 11.05 L30.09 10.32 L29.58 9.63 L29.01 8.99 L28.4 8.4 L27.73 7.85 L26.84 7.24 L26.07 6.82 L25.05 6.37 L24.18 6.08 L23.05 5.8 L22.09 5.66 L20.85 5.58 L19.84 5.6 L18.86 5.69 L17.69 5.9 L16.8 6.14 L15.74 6.54 L14.94 6.92 L14 7.48 L13.13 8.12 L12.34 8.84 L11.36 9.97 L10.88 10.68 L10.45 11.43 L9.83 12.82 L9.4 14.32 L9.2 15.44 L9.11 16.61 L9.1 23.52 L4.96 31.34 L25.57 31.34"/><g data-part="clapper"><path d="M16 37.32 L16.52 38.09 L16.82 38.42 L17.33 38.87 L17.69 39.12 L18.29 39.43 L19.16 39.73 L20.35 39.9 L21.58 39.82 L22.49 39.6 L22.91 39.43 L23.51 39.12"/></g></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="bell"><path class="b" d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z"/><g data-part="clapper"><path class="i" d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32"/></g></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bell"><path d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z" fill="#FFB020" stroke="#FFB020"/><g data-part="clapper"><path d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32" fill="none" stroke="#FFB020"/></g></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {bell: null, clapper: "bell", mark: null},
  motion: [{verb: "ring", part: "bell", pivot: [20.6, 7], amp: 9, cycles: 2, tone: "bell", pitch: 1180}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
