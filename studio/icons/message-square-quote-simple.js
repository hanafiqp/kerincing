// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-square-quote-simple",
  label: "Message square quote simple",
  group: "Basic messages",
  story: "Bubble swells, quotes hop",
  color: "#16B8A6",
  body: "ui",
  size: 1.1,
  simple: "message-square-quote",
  line: `<g data-part="bubble"><path class="s n" d="M23.5 33.5 L17 33.5 L9.5 40 L9.5 33.5 L9.02 33.47 L8.08 33.24 L7.64 33.04 L6.85 32.49 L6.21 31.77 L5.96 31.36 L5.62 30.46 L5.53 29.98 L5.5 9.5 L5.62 8.54 L5.76 8.08 L6.21 7.23 L6.51 6.85 L7.23 6.21 L8.08 5.76 L9.02 5.53 L9.5 5.5 L33.5 5.5 L34.46 5.62 L35.36 5.96 L36.15 6.51 L36.79 7.23 L37.04 7.64 L37.38 8.54 L37.5 9.5 L37.5 24.5 L36.83 24.7 L36.18 24.61 L33.49 24.66 L32.81 24.77 L31.46 25.13 L30.19 25.74 L27.82 27.33 L26.32 28.92 L25.41 30.1 L24.12 32.83 Z"/><path d="M23.75 33.5 L17 33.5 L9.5 40 L9.5 33.5 L8.78 33.43 L8.08 33.24 L7.43 32.92 L6.85 32.49 L6.35 31.97 L5.85 31.14 L5.62 30.46 L5.51 29.74 L5.51 9.26 L5.68 8.31 L6.08 7.43 L6.67 6.67 L7.23 6.21 L7.86 5.85 L8.31 5.68 L8.78 5.57 L9.5 5.5 L33.5 5.5 L34.22 5.57 L34.69 5.68 L35.57 6.08 L36.33 6.67 L36.92 7.43 L37.24 8.08 L37.47 9.02 L37.5 24.5"/></g><g data-part="mark"><path d="M34 31 C30.6 32.4 29.4 35 29.4 40.4 H33.4 V36.6 M44 31 C40.6 32.4 39.4 35 39.4 40.4 H43.4 V36.6"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z"/></g><path class="gap b" d="M29.4 40.4 L34 31 H44 L43.4 40.4 Z"/><path class="gap i" d="M34 31 C30.6 32.4 29.4 35 29.4 40.4 H33.4 V36.6"/><path class="gap i" d="M44 31 C40.6 32.4 39.4 35 39.4 40.4 H43.4 V36.6"/><g data-part="mark"><path class="i" d="M34 31 C30.6 32.4 29.4 35 29.4 40.4 H33.4 V36.6"/><path class="i" d="M44 31 C40.6 32.4 39.4 35 39.4 40.4 H43.4 V36.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z" fill="#16B8A6" stroke="#16B8A6"/></g><path d="M29.4 40.4 L34 31 H44 L43.4 40.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M34 31 C30.6 32.4 29.4 35 29.4 40.4 H33.4 V36.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M44 31 C40.6 32.4 39.4 35 39.4 40.4 H43.4 V36.6" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M34 31 C30.6 32.4 29.4 35 29.4 40.4 H33.4 V36.6" fill="none" stroke="#16B8A6"/><path d="M44 31 C40.6 32.4 39.4 35 39.4 40.4 H43.4 V36.6" fill="none" stroke="#16B8A6"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch"}, {part: "mark", verb: "pop", scale: 1.2, beats: 2, gap: 150, sfx: "pair", delay: 150}],
};
