// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-square-minus-simple",
  label: "Message square minus simple",
  group: "Basic messages",
  story: "Bubble swells, minus slides",
  color: "#16B8A6",
  body: "ui",
  size: 1.1,
  simple: "message-square-minus",
  line: `<g data-part="bubble"><path class="s n" d="M23.5 33.5 L17 33.5 L9.5 40 L9.5 33.5 L9.02 33.47 L8.08 33.24 L7.64 33.04 L6.85 32.49 L6.21 31.77 L5.96 31.36 L5.62 30.46 L5.53 29.98 L5.5 9.5 L5.62 8.54 L5.76 8.08 L6.21 7.23 L6.85 6.51 L7.23 6.21 L8.08 5.76 L9.02 5.53 L9.5 5.5 L33.5 5.5 L34.46 5.62 L35.36 5.96 L36.15 6.51 L36.79 7.23 L37.04 7.64 L37.38 8.54 L37.5 9.5 L37.47 29.98 L37.06 30.12 L35.54 30.17 L30.59 30.12 L28.19 30.25 L26.64 30.78 L25.96 31.2 L25.29 31.68 L24.22 32.88 Z"/><path d="M23.75 33.5 L17 33.5 L9.5 40 L9.5 33.5 L8.78 33.43 L7.86 33.15 L7.23 32.79 L6.67 32.33 L6.21 31.77 L5.85 31.14 L5.57 30.22 L5.5 29.5 L5.53 9.02 L5.68 8.31 L5.85 7.86 L6.21 7.23 L6.51 6.85 L6.85 6.51 L7.43 6.08 L7.86 5.85 L8.54 5.62 L9.5 5.5 L33.74 5.51 L34.46 5.62 L34.92 5.76 L35.57 6.08 L36.15 6.51 L36.65 7.03 L37.04 7.64 L37.38 8.54 L37.49 9.26 L37.47 29.98"/></g><g data-part="mark"><path d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z" fill="#16B8A6" stroke="#16B8A6"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#16B8A6"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch"}, {verb: "slide", part: "mark", by: [-5, 0], hold: 90, sfx: "remove", delay: 150}],
};
