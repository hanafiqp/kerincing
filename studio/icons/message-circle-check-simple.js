// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-circle-check-simple",
  label: "Message circle check simple",
  group: "Round messages",
  story: "Bubble pops, check lands",
  color: "#5B7CFF",
  body: "ui",
  size: 0.9,
  simple: "message-circle-check",
  line: `<g data-part="face1"><path class="s n" d="M22.81 37.98 L20.82 37.95 L18.37 37.58 L16 36.84 L14.2 36 L5.8 38.5 L8 30.4 L7.25 29.1 L6.44 27.28 L5.86 25.38 L5.5 23.41 L5.39 21.42 L5.52 19.43 L5.78 17.96 L6.32 16.04 L7.1 14.2 L8.37 12.05 L9.6 10.49 L11.4 8.76 L13.44 7.33 L15.21 6.41 L17.08 5.72 L19.02 5.25 L21 5.02 L23.49 5.06 L25.94 5.46 L27.84 6.04 L29.65 6.84 L31.77 8.15 L33.3 9.41 L34.99 11.23 L36.38 13.28 L37.27 15.06 L37.93 16.93 L38.43 19.36 L38.57 21.84 L38.41 23.82 L37.88 26.24 L36.99 28.56 L36.29 29.88 L35.68 30.81 L34.6 32.13 L34.13 32.58 L33.32 31.9 L32.42 31.31 L31.56 30.98 L30.64 30.73 L29.75 30.64 L28.83 30.65 L27.97 30.8 L26.4 31.47 L25.63 31.92 L24.43 33.13 L23.58 34.61 L23.21 36.26 L23.1 37.1 Z"/><path d="M23.09 37.97 L21.85 38 L20.85 37.95 L19.61 37.82 L18.39 37.58 L17.18 37.26 L16.24 36.93 L15.32 36.55 L14.2 36 L5.8 38.5 L8 30.4 L7.14 28.88 L6.44 27.28 L5.92 25.62 L5.61 24.15 L5.42 22.42 L5.4 20.92 L5.56 19.18 L5.89 17.47 L6.32 16.04 L6.99 14.42 L7.82 12.89 L8.66 11.65 L9.6 10.49 L10.84 9.25 L11.99 8.3 L13.44 7.33 L14.54 6.73 L15.9 6.13 L17.32 5.65 L18.53 5.35 L20.01 5.11 L21.25 5.01 L22.75 5.01 L24.24 5.14 L25.47 5.35 L26.92 5.73 L28.09 6.14 L29.46 6.75 L30.77 7.48 L31.8 8.17 L32.97 9.11 L33.87 9.97 L34.87 11.08 L35.76 12.28 L36.54 13.56 L37.1 14.68 L37.65 16.07 L38.02 17.26 L38.34 18.72 L38.5 19.96 L38.57 21.45 L38.53 22.7 L38.35 24.18 L38.1 25.4 L37.69 26.84 L37.24 28 L36.7 29.13 L35.95 30.43"/></g><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z" fill="#5B7CFF" stroke="#5B7CFF"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {face1: null, mark: null},
  motion: [{verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop"}, {verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150}],
};
