// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-square-x-simple",
  label: "Message square x simple",
  group: "Basic messages",
  story: "Bubble swells, x shakes no",
  color: "#16B8A6",
  body: "ui",
  size: 1.1,
  simple: "message-square-x",
  line: `<g data-part="bubble"><path class="s n" d="M25 33.5 L17 33.5 L9.5 40 L9.5 33.5 L9.02 33.47 L8.08 33.24 L7.64 33.04 L6.85 32.49 L6.21 31.77 L5.96 31.36 L5.62 30.46 L5.53 29.98 L5.5 9.5 L5.62 8.54 L5.96 7.64 L6.51 6.85 L7.23 6.21 L8.08 5.76 L9.02 5.53 L9.5 5.5 L33.98 5.53 L34.92 5.76 L35.77 6.21 L36.49 6.85 L36.79 7.23 L37.04 7.64 L37.38 8.54 L37.5 9.5 L37.5 26.5 L36.92 27.55 L36.4 27.36 L35.83 26.79 L34.53 25.88 L33.8 25.53 L33.07 25.33 L32.3 25.17 L31.55 25.16 L30.01 25.28 L29.28 25.51 L28.61 25.85 L27.33 26.67 L26.79 27.2 L25.6 29.13 L25.19 30.59 L25.14 32.12 L25.28 32.89 Z"/><path d="M25.25 33.5 L17 33.5 L9.5 40 L9.5 33.5 L8.78 33.43 L8.08 33.24 L7.43 32.92 L6.85 32.49 L6.35 31.97 L5.85 31.14 L5.62 30.46 L5.51 29.74 L5.51 9.26 L5.68 8.31 L5.85 7.86 L6.21 7.23 L6.85 6.51 L7.64 5.96 L8.54 5.62 L9.5 5.5 L33.5 5.5 L34.22 5.57 L34.69 5.68 L35.36 5.96 L35.77 6.21 L36.49 6.85 L37.04 7.64 L37.38 8.54 L37.49 9.26 L37.5 26.75"/></g><g data-part="mark"><path d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z" fill="#16B8A6" stroke="#16B8A6"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#16B8A6"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#16B8A6"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
