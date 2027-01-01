// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-minus-simple",
  label: "Message minus simple",
  group: "Messages",
  story: "Bubble pops, minus slides",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-minus",
  line: `<g data-part="bubble"><path class="s n" d="M24 33 L21 33 L12 39.5 L12 33 L10.51 32.84 L9.55 32.56 L8.65 32.14 L7.42 31.29 L6.71 30.58 L5.86 29.35 L5.44 28.45 L5.07 27 L5 26 L5 12 L5.07 11 L5.28 10.03 L5.86 8.65 L6.71 7.42 L7.42 6.71 L8.22 6.11 L9.09 5.63 L10.51 5.16 L11.5 5.02 L32.5 5.02 L33.97 5.28 L35.35 5.86 L36.58 6.71 L37.29 7.42 L37.89 8.22 L38.37 9.09 L38.72 10.03 L38.93 11 L39 12 L38.98 26.5 L38.72 27.97 L38.14 29.35 L37.89 29.78 L37.42 30.17 L36.65 30.1 L35.5 30.18 L30.46 30.1 L28.04 30.28 L27.26 30.53 L25.8 31.29 L24.69 32.41 Z"/><path d="M24 33 L21 33 L12 39.5 L12 33 L11 32.93 L10.03 32.72 L9.32 32.47 L8.43 32.02 L7.61 31.45 L6.88 30.77 L6.25 29.99 L5.74 29.13 L5.44 28.45 L5.22 27.73 L5.07 27 L5 26.25 L5 12 L5.04 11.25 L5.16 10.51 L5.44 9.55 L5.86 8.65 L6.4 7.81 L7.05 7.05 L7.81 6.4 L8.65 5.86 L9.55 5.44 L10.51 5.16 L11.25 5.04 L12 5 L32.5 5.02 L33.49 5.16 L34.68 5.53 L35.78 6.11 L36.77 6.88 L37.29 7.42 L37.75 8.01 L38.37 9.09 L38.78 10.27 L38.93 11 L39 11.75 L38.98 26.5 L38.89 27.24 L38.64 28.21 L38.26 29.13 L37.75 29.99"/></g><g data-part="mark"><path d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#8B6CFF"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop"}, {verb: "slide", part: "mark", by: [-5, 0], hold: 90, sfx: "remove", delay: 150}],
};
