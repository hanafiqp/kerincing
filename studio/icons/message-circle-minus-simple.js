// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-circle-minus-simple",
  label: "Message circle minus simple",
  group: "Round messages",
  story: "Bubble pops, minus slides",
  color: "#5B7CFF",
  body: "ui",
  size: 0.9,
  simple: "message-circle-minus",
  line: `<g data-part="face1"><path class="s n" d="M22.81 37.98 L20.82 37.95 L18.37 37.58 L16 36.84 L14.2 36 L5.8 38.5 L8 30.4 L7.03 28.66 L6.27 26.81 L5.75 24.89 L5.45 22.92 L5.4 20.92 L5.59 18.94 L6.02 16.99 L6.68 15.11 L7.82 12.89 L8.96 11.25 L10.65 9.42 L12.19 8.15 L13.87 7.08 L15.67 6.22 L18.04 5.45 L20.01 5.11 L22.5 5.01 L24.48 5.18 L26.42 5.58 L28.76 6.41 L30.52 7.33 L32.16 8.44 L33.66 9.75 L35.29 11.62 L36.38 13.28 L37.45 15.52 L38.18 17.9 L38.49 19.86 L38.57 21.84 L38.33 24.31 L37.73 26.72 L36.99 28.56 L36.29 29.88 L35.88 30.13 L35.46 30.19 L33.6 30.13 L31.28 30.18 L29.61 30.1 L27.85 30.37 L26.96 30.64 L25.45 31.58 L24.32 32.9 L23.82 33.64 L23.46 34.45 L23.25 35.31 L23.21 37.06 Z"/><path d="M23.09 37.97 L21.85 38 L20.85 37.95 L19.61 37.82 L18.39 37.58 L17.18 37.26 L16.24 36.93 L15.32 36.55 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.53 27.52 L6.05 26.1 L5.65 24.4 L5.43 22.67 L5.4 20.92 L5.52 19.43 L5.83 17.71 L6.32 16.04 L6.88 14.65 L7.69 13.1 L8.51 11.85 L9.6 10.49 L10.65 9.42 L11.99 8.3 L13.23 7.46 L14.54 6.73 L15.67 6.22 L17.08 5.72 L18.29 5.4 L19.76 5.14 L21 5.02 L22.5 5.01 L23.99 5.11 L25.22 5.3 L26.68 5.66 L28.09 6.14 L29.24 6.64 L30.55 7.35 L31.6 8.03 L32.78 8.94 L33.7 9.79 L34.71 10.89 L35.48 11.88 L36.16 12.91 L36.88 14.23 L37.39 15.37 L37.88 16.78 L38.25 18.23 L38.45 19.46 L38.55 20.7 L38.56 22.2 L38.43 23.69 L38.22 24.92 L37.84 26.37 L37.43 27.54 L36.93 28.69 L36.21 30"/></g><g data-part="mark"><path d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z" fill="#5B7CFF" stroke="#5B7CFF"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {face1: null, mark: null},
  motion: [{verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop"}, {verb: "slide", part: "mark", by: [-5, 0], hold: 90, sfx: "remove", delay: 150}],
};
