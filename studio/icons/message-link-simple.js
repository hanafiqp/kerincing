// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-link-simple",
  label: "Message link simple",
  group: "Message actions",
  story: "Bubble pops, links pull tight",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-link",
  line: `<g data-part="bubble"><path class="s n" d="M24.5 33 L21 33 L12 39.5 L12 33 L11 32.93 L10.03 32.72 L8.65 32.14 L7.42 31.29 L6.71 30.58 L6.11 29.78 L5.44 28.45 L5.16 27.49 L5.02 26.5 L5.02 11.5 L5.28 10.03 L5.63 9.09 L6.11 8.22 L7.05 7.05 L8.22 6.11 L9.55 5.44 L10.51 5.16 L11.5 5.02 L32.5 5.02 L33.97 5.28 L35.35 5.86 L36.58 6.71 L37.29 7.42 L37.89 8.22 L38.37 9.09 L38.72 10.03 L38.98 11.5 L39 22 L38.06 22.69 L36.44 23 L34.93 23.59 L33.58 24.45 L32.41 25.43 L30 27.87 L29.39 29.05 L27.27 30.51 L26.85 31.01 L25.29 32.51 Z"/><path d="M24.75 33 L21 33 L12 39.5 L12 33 L10.76 32.89 L9.55 32.56 L8.43 32.02 L7.42 31.29 L6.55 30.39 L5.86 29.35 L5.36 28.21 L5.07 27 L5 26 L5 12 L5.07 11 L5.22 10.27 L5.44 9.55 L5.98 8.43 L6.4 7.81 L6.88 7.23 L7.81 6.4 L8.65 5.86 L9.79 5.36 L10.76 5.11 L11.75 5 L32.25 5 L33 5.07 L33.73 5.22 L34.45 5.44 L35.13 5.74 L35.78 6.11 L36.39 6.55 L36.95 7.05 L37.45 7.61 L37.89 8.22 L38.26 8.87 L38.64 9.79 L38.84 10.51 L38.96 11.25 L39 12 L39 22.25"/></g><g data-part="mark"><path d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8 M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z"/></g><path class="gap i" d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8"/><path class="gap i" d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2"/><g data-part="mark"><path class="i" d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8"/><path class="i" d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><path d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8" fill="none" stroke="#8B6CFF"/><path d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2" fill="none" stroke="#8B6CFF"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop"}, {part: "mark", verb: "pop", scale: 1.2, beats: 2, gap: 130, sfx: "clink", delay: 150}],
};
