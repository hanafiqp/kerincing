// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-pin-simple",
  label: "Message pin simple",
  group: "Message actions",
  story: "Bubble pops, pin is pushed in",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-pin",
  line: `<g data-part="bubble"><path class="s n" d="M25 33 L21 33 L12 39.5 L12 33 L10.51 32.84 L9.55 32.56 L8.65 32.14 L7.42 31.29 L6.71 30.58 L5.86 29.35 L5.44 28.45 L5.07 27 L5 26 L5.02 11.5 L5.28 10.03 L5.63 9.09 L6.11 8.22 L7.05 7.05 L8.22 6.11 L9.09 5.63 L10.51 5.16 L11.5 5.02 L32 5 L33.49 5.16 L34.91 5.63 L35.78 6.11 L36.58 6.71 L37.6 7.81 L38.14 8.65 L38.56 9.55 L38.84 10.51 L38.98 11.5 L39 22 L38.13 22.09 L37.3 22.02 L36.46 22.1 L35.62 22.03 L34.78 22.1 L33.91 22.02 L33.06 22.1 L32.14 22.03 L30.42 22.43 L29.62 22.8 L28.18 23.84 L27.58 24.49 L27.08 25.25 L26.41 26.95 L26.24 27.87 L26.26 31.35 L25.97 31.94 L25.52 32.47 Z"/><path d="M25 33 L21 33 L12 39.5 L12 33 L10.76 32.89 L9.55 32.56 L8.43 32.02 L7.42 31.29 L6.55 30.39 L5.86 29.35 L5.36 28.21 L5.07 27 L5 26 L5 12 L5.04 11.25 L5.28 10.03 L5.53 9.32 L5.86 8.65 L6.55 7.61 L7.05 7.05 L7.61 6.55 L8.65 5.86 L9.55 5.44 L10.76 5.11 L11.75 5 L32.25 5 L33 5.07 L33.73 5.22 L34.45 5.44 L35.13 5.74 L35.78 6.11 L36.39 6.55 L36.95 7.05 L37.45 7.61 L37.89 8.22 L38.26 8.87 L38.56 9.55 L38.78 10.27 L38.93 11 L39 11.75 L39 22"/></g><g data-part="mark"><path class="s ac" d="M32.6 28.4 H40.4 V33.6 L43.6 38 H29.4 L32.6 33.6 Z"/><path d="M36.5 38 V45.2"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z"/></g><path class="gap b" d="M32.6 28.4 H40.4 V33.6 L43.6 38 H29.4 L32.6 33.6 Z"/><path class="gap i" d="M36.5 38 V45.2"/><g data-part="mark"><path class="i" d="M32.6 28.4 H40.4 V33.6 L43.6 38 H29.4 L32.6 33.6 Z"/><path class="i" d="M36.5 38 V45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><path d="M32.6 28.4 H40.4 V33.6 L43.6 38 H29.4 L32.6 33.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M36.5 38 V45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.6 28.4 H40.4 V33.6 L43.6 38 H29.4 L32.6 33.6 Z" fill="none" stroke="#8B6CFF"/><path d="M36.5 38 V45.2" fill="none" stroke="#8B6CFF"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop"}, {part: "mark", verb: "press", depth: 1.8, sfx: "latch", delay: 150}],
};
