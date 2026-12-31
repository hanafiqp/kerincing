// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-square-check-simple",
  label: "Message square check simple",
  group: "Basic messages",
  story: "Bubble swells, check lands",
  color: "#16B8A6",
  body: "ui",
  size: 1.1,
  simple: "message-square-check",
  line: `<g data-part="bubble"><path class="s n" d="M24 33.5 L17 33.5 L9.5 40 L9.5 33.5 L9.02 33.47 L8.08 33.24 L7.64 33.04 L6.85 32.49 L6.21 31.77 L5.96 31.36 L5.62 30.46 L5.53 29.98 L5.5 9.5 L5.62 8.54 L5.76 8.08 L6.21 7.23 L6.85 6.51 L7.23 6.21 L8.08 5.76 L9.02 5.53 L9.5 5.5 L33.5 5.5 L34.46 5.62 L35.36 5.96 L36.15 6.51 L36.79 7.23 L37.04 7.64 L37.38 8.54 L37.5 9.5 L37.5 28.5 L36.97 29.36 L34.8 31.94 L34.35 32.35 L34.2 32.65 L33.43 31.95 L31.89 31.09 L30.26 30.68 L29.47 30.66 L27.83 30.83 L27.08 31.08 L25.76 31.87 L25.12 32.35 L24.6 32.91 Z"/><path d="M24 33.5 L17 33.5 L9.5 40 L9.5 33.5 L8.78 33.43 L8.08 33.24 L7.43 32.92 L6.85 32.49 L6.35 31.97 L5.85 31.14 L5.62 30.46 L5.51 29.74 L5.53 9.02 L5.76 8.08 L6.08 7.43 L6.35 7.03 L6.85 6.51 L7.23 6.21 L8.08 5.76 L8.78 5.57 L9.5 5.5 L33.5 5.5 L34.22 5.57 L34.69 5.68 L35.36 5.96 L35.97 6.35 L36.49 6.85 L37.04 7.64 L37.38 8.54 L37.49 9.26 L37.5 28.5"/></g><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z" fill="#16B8A6" stroke="#16B8A6"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#16B8A6"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150}],
};
