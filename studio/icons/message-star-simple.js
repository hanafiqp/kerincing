// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-star-simple",
  label: "Message star simple",
  group: "Messages",
  story: "Bubble pops, star twirls",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-star",
  line: `<g data-part="bubble"><path class="s n" d="M22 33 L21 33 L12 39.5 L12 33 L10.51 32.84 L9.55 32.56 L8.65 32.14 L7.42 31.29 L6.71 30.58 L5.86 29.35 L5.44 28.45 L5.07 27 L5 26 L5.02 11.5 L5.16 10.51 L5.44 9.55 L5.86 8.65 L6.4 7.81 L7.42 6.71 L8.65 5.86 L9.55 5.44 L11 5.07 L12 5 L32 5 L33 5.07 L33.97 5.28 L35.35 5.86 L36.58 6.71 L37.29 7.42 L37.89 8.22 L38.37 9.09 L38.72 10.03 L38.98 11.5 L39 22.5 L38.14 22.5 L37.3 22.32 L35.59 22.33 L33.93 22.74 L32.48 23.73 L31.83 24.27 L31.27 24.94 L29.75 27.87 L27.19 28.26 L25.45 28.9 L24.67 29.39 L24.01 29.98 L22.95 31.42 L22.58 32.23 Z"/><path d="M22.25 33 L21 33 L12 39.5 L12 33 L11 32.93 L10.03 32.72 L9.32 32.47 L8.43 32.02 L7.61 31.45 L6.88 30.77 L6.25 29.99 L5.74 29.13 L5.44 28.45 L5.22 27.73 L5.07 27 L5 26.25 L5 12 L5.04 11.25 L5.16 10.51 L5.36 9.79 L5.63 9.09 L5.98 8.43 L6.4 7.81 L6.88 7.23 L7.61 6.55 L8.22 6.11 L9.09 5.63 L10.03 5.28 L11 5.07 L12 5 L32.25 5 L33.24 5.11 L33.97 5.28 L34.68 5.53 L35.35 5.86 L35.99 6.25 L36.58 6.71 L37.12 7.23 L37.6 7.81 L38.02 8.43 L38.37 9.09 L38.64 9.79 L38.84 10.51 L38.96 11.25 L39 12 L39 22.5"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#8B6CFF"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
