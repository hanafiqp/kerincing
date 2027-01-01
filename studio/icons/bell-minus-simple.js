// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bell-minus-simple",
  label: "Bell minus simple",
  group: "Alerts & status",
  story: "Bell swings, minus slides",
  color: "#FFB020",
  accent: "#5B7CFF",
  body: "metal",
  size: 0.8,
  simple: "bell-minus",
  line: `<g data-part="bell"><path class="s n" d="M35.55 30.04 L32.1 23.52 L32.09 16.61 L31.9 14.79 L31.59 13.5 L31.15 12.27 L30.58 11.11 L29.63 9.71 L28.48 8.47 L27.14 7.43 L25.61 6.6 L23.92 6 L22.08 5.66 L20.6 5.58 L18.65 5.72 L16.84 6.13 L16 6.43 L14.8 6.99 L14.06 7.43 L13.04 8.19 L12.41 8.76 L11.57 9.71 L10.83 10.75 L10.22 11.87 L9.49 13.92 L9.17 15.69 L9.1 17.08 L9.1 23.52 L4.96 31.34 L25.32 31.34 L26.08 31.18 L26.47 30.87 L26.96 30.63 L28.02 30.31 L28.59 30.22 L30.16 30.11 L32.68 30.16 L33.91 30.1 L34.24 30.19 L34.49 30.11 L35.05 30.16 L35.3 30.11 Z"/><path d="M35.55 30.04 L32.1 23.52 L32.1 16.84 L31.97 15.22 L31.7 13.88 L31.29 12.62 L30.75 11.43 L30.09 10.32 L29.58 9.63 L29.01 8.99 L27.9 7.98 L26.65 7.13 L25.26 6.45 L23.73 5.96 L22.09 5.66 L20.6 5.58 L18.86 5.69 L17.69 5.9 L16.37 6.29 L15.13 6.82 L14 7.48 L12.96 8.26 L12.04 9.15 L11.24 10.14 L10.55 11.24 L10.07 12.21 L9.69 13.24 L9.4 14.32 L9.2 15.44 L9.1 16.84 L9.1 23.52 L4.96 31.34 L25.57 31.34"/><path d="M16 37.32 L16.52 38.09 L16.82 38.42 L17.33 38.87 L17.69 39.12 L18.29 39.43 L19.16 39.73 L20.35 39.9 L21.58 39.82 L22.49 39.6 L22.91 39.43 L23.51 39.12"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="bell"><path class="b" d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z"/><path class="i" d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bell"><path d="M20.6 5.58 C13.7 5.58 9.1 10.64 9.1 17.08 L9.1 23.52 L4.96 31.34 L36.24 31.34 L32.1 23.52 L32.1 17.08 C32.1 10.64 27.5 5.58 20.6 5.58 Z" fill="#FFB020" stroke="#FFB020"/><path d="M16 37.32 C16.92 38.98 18.58 39.9 20.6 39.9 C22.62 39.9 24.28 38.98 25.2 37.32" fill="none" stroke="#FFB020"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {bell: null, mark: null},
  motion: [{verb: "ring", part: "bell", pivot: [20.6, 7], amp: 9, cycles: 2, tone: "bell", pitch: 1180}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
