// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-square-text-simple",
  label: "Message square text simple",
  group: "Basic messages",
  story: "Bubble swells, lines write",
  color: "#16B8A6",
  body: "ui",
  size: 1.1,
  simple: "message-square-text",
  line: `<g data-part="bubble"><path class="s n" d="M22 33.5 L17 33.5 L9.5 40 L9.5 33.5 L9.02 33.47 L8.08 33.24 L7.64 33.04 L6.85 32.49 L6.21 31.77 L5.96 31.36 L5.62 30.46 L5.53 29.98 L5.5 9.5 L5.62 8.54 L5.76 8.08 L6.21 7.23 L6.85 6.51 L7.23 6.21 L8.08 5.76 L9.02 5.53 L9.5 5.5 L33.98 5.53 L34.92 5.76 L35.77 6.21 L36.49 6.85 L36.79 7.23 L37.04 7.64 L37.38 8.54 L37.5 9.5 L37.5 26.5 L36.9 26.66 L30.44 26.63 L27.8 26.69 L26.88 26.86 L26.03 27.16 L25.18 27.53 L24.5 28.08 L23.85 28.68 L23.32 29.38 L22.83 30.11 L22.47 30.91 L22.25 31.77 L22.17 32.66 Z"/><path d="M22 33.5 L17 33.5 L9.5 40 L9.5 33.5 L8.78 33.43 L8.08 33.24 L7.43 32.92 L6.85 32.49 L6.35 31.97 L5.85 31.14 L5.62 30.46 L5.51 29.74 L5.53 9.02 L5.76 8.08 L6.21 7.23 L6.85 6.51 L7.43 6.08 L7.86 5.85 L8.78 5.57 L9.5 5.5 L33.5 5.5 L34.22 5.57 L34.69 5.68 L35.36 5.96 L35.77 6.21 L36.49 6.85 L37.04 7.64 L37.38 8.54 L37.49 9.26 L37.5 26.5"/></g><g data-part="mark"><path d="M28.5 33 H44.5 M28.5 40.5 H39"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z"/></g><path class="gap i" d="M28.5 33 H44.5"/><path class="gap i" d="M28.5 40.5 H39"/><g data-part="mark"><path class="i" d="M28.5 33 H44.5"/><path class="i" d="M28.5 40.5 H39"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z" fill="#16B8A6" stroke="#16B8A6"/></g><path d="M28.5 33 H44.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M28.5 40.5 H39" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M28.5 33 H44.5" fill="none" stroke="#16B8A6"/><path d="M28.5 40.5 H39" fill="none" stroke="#16B8A6"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch"}, {verb: "slide", part: "mark", by: [3, 0], hold: 60, sfx: "write", delay: 150}],
};
