// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-code-simple",
  label: "Message code simple",
  group: "Messages",
  story: "Bubble pops, brackets type",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-code",
  line: `<g data-part="bubble"><path class="s n" d="M23 33 L21 33 L12 39.5 L12 33 L11 32.93 L10.03 32.72 L8.65 32.14 L7.81 31.6 L7.05 30.95 L6.4 30.19 L5.86 29.35 L5.28 27.97 L5.02 26.5 L5.02 11.5 L5.28 10.03 L5.86 8.65 L6.71 7.42 L7.42 6.71 L8.22 6.11 L9.09 5.63 L10.51 5.16 L11.5 5.02 L32.5 5.02 L33.97 5.28 L35.35 5.86 L36.58 6.71 L37.29 7.42 L37.89 8.22 L38.37 9.09 L38.72 10.03 L38.98 11.5 L39 25 L38.23 25.17 L34.68 25.11 L32.48 25.21 L31.71 25.28 L30.27 25.75 L28.99 26.57 L27.88 27.62 L27.42 28.22 L23.72 32.35 Z"/><path d="M23 33 L21 33 L12 39.5 L12 33 L11 32.93 L10.03 32.72 L9.32 32.47 L8.43 32.02 L7.61 31.45 L6.88 30.77 L6.25 29.99 L5.74 29.13 L5.44 28.45 L5.22 27.73 L5.07 27 L5 26.25 L5 12 L5.07 11 L5.28 10.03 L5.53 9.32 L5.98 8.43 L6.4 7.81 L6.88 7.23 L7.61 6.55 L8.22 6.11 L8.87 5.74 L9.55 5.44 L10.27 5.22 L11 5.07 L11.75 5 L32 5 L33 5.07 L33.97 5.28 L34.91 5.63 L35.78 6.11 L36.77 6.88 L37.29 7.42 L37.75 8.01 L38.14 8.65 L38.47 9.32 L38.72 10.03 L38.89 10.76 L39 12 L39 25"/></g><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5 M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z"/></g><path class="gap b" d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z"/><path class="gap i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="gap i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/><g data-part="mark"><path class="i" d="M33 31.5 L28.5 36.5 L33 41.5"/><path class="i" d="M39.5 31.5 L44 36.5 L39.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><path d="M28.5 36.5 L33 31.5 H39.5 L44 36.5 L39.5 41.5 H33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M33 31.5 L28.5 36.5 L33 41.5" fill="none" stroke="#8B6CFF"/><path d="M39.5 31.5 L44 36.5 L39.5 41.5" fill="none" stroke="#8B6CFF"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop"}, {verb: "pop", part: "mark", scale: 1.18, sfx: "pair", beats: 2, gap: 190, delay: 150}],
};
