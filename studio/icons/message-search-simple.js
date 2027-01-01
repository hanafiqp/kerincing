// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-search-simple",
  label: "Message search simple",
  group: "Messages",
  story: "Bubble pops, lens looks round",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-search",
  line: `<g data-part="bubble"><path class="s n" d="M22.5 33 L21 33 L12 39.5 L12 33 L10.51 32.84 L9.55 32.56 L8.65 32.14 L7.42 31.29 L6.71 30.58 L6.11 29.78 L5.63 28.91 L5.16 27.49 L5 26 L5 12 L5.07 11 L5.44 9.55 L5.86 8.65 L6.4 7.81 L7.05 7.05 L7.81 6.4 L8.65 5.86 L9.55 5.44 L10.51 5.16 L11.5 5.02 L32.5 5.02 L33.97 5.28 L35.35 5.86 L36.58 6.71 L37.6 7.81 L38.14 8.65 L38.56 9.55 L38.84 10.51 L38.98 11.5 L39 23 L38.13 23.14 L37.34 22.85 L35.67 22.61 L33.96 22.58 L33.1 22.65 L31.38 22.95 L30.53 23.18 L28.91 23.9 L27.44 24.9 L26.04 26 L24.93 27.39 L23.93 28.85 L23.21 30.47 L22.79 32.18 Z"/><path d="M22.5 33 L21 33 L12 39.5 L12 33 L11 32.93 L10.03 32.72 L9.32 32.47 L8.43 32.02 L7.61 31.45 L6.88 30.77 L6.25 29.99 L5.74 29.13 L5.44 28.45 L5.22 27.73 L5.07 27 L5 26.25 L5 12 L5.04 11.25 L5.22 10.27 L5.44 9.55 L5.74 8.87 L6.11 8.22 L6.55 7.61 L7.05 7.05 L7.61 6.55 L8.43 5.98 L9.09 5.63 L10.03 5.28 L11 5.07 L12 5 L32.25 5 L33.24 5.11 L33.97 5.28 L34.68 5.53 L35.35 5.86 L35.99 6.25 L36.58 6.71 L37.12 7.23 L37.6 7.81 L38.02 8.43 L38.37 9.09 L38.64 9.79 L38.84 10.51 L38.96 11.25 L39 12 L39 23.25"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#8B6CFF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#8B6CFF"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop"}, {verb: "slide", part: "mark", by: [-4, -3], hold: 160, sfx: "look", delay: 150}],
};
