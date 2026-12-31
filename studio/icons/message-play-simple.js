// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-play-simple",
  label: "Message play simple",
  group: "Message actions",
  story: "Bubble pops, play pops",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-play",
  line: `<g data-part="bubble"><path class="s n" d="M25.5 33 L21 33 L12 39.5 L12 33 L10.51 32.84 L9.55 32.56 L8.65 32.14 L7.42 31.29 L6.71 30.58 L6.11 29.78 L5.63 28.91 L5.16 27.49 L5 26 L5 12 L5.07 11 L5.28 10.03 L5.86 8.65 L6.4 7.81 L7.05 7.05 L8.22 6.11 L9.09 5.63 L10.03 5.28 L11 5.07 L12 5 L32.5 5.02 L33.49 5.16 L34.91 5.63 L36.19 6.4 L36.95 7.05 L37.6 7.81 L38.14 8.65 L38.72 10.03 L38.93 11 L39 12 L39 26 L38.42 25.81 L37.82 25.5 L35.72 24.19 L34.01 23.36 L33.12 23.13 L32.22 23.05 L30.46 23.25 L29.62 23.52 L28.09 24.37 L27.43 24.93 L26.87 25.61 L26.04 27.16 L25.78 28.01 L25.66 28.91 L25.61 29.8 L25.68 31.52 L25.61 32.27 Z"/><path d="M25.5 33 L21 33 L12 39.5 L12 33 L10.76 32.89 L9.55 32.56 L8.43 32.02 L7.42 31.29 L6.88 30.77 L6.4 30.19 L5.74 29.13 L5.28 27.97 L5.04 26.75 L5 26 L5 12 L5.11 10.76 L5.28 10.03 L5.53 9.32 L5.98 8.43 L6.4 7.81 L6.88 7.23 L7.61 6.55 L8.22 6.11 L8.87 5.74 L9.55 5.44 L10.27 5.22 L11 5.07 L11.75 5 L32.25 5 L33.24 5.11 L34.21 5.36 L35.13 5.74 L35.99 6.25 L36.95 7.05 L37.45 7.61 L37.89 8.22 L38.26 8.87 L38.56 9.55 L38.78 10.27 L38.93 11 L39 12 L39 26"/></g><g data-part="mark"><path class="s ac" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z"/></g><path class="gap b" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/><g data-part="mark"><path class="i" d="M32 29.4 L43.8 36.5 L32 43.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32 29.4 L43.8 36.5 L32 43.6 Z" fill="none" stroke="#8B6CFF"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop"}, {part: "mark", verb: "pop", scale: 1.2, sfx: "play", delay: 150}],
};
