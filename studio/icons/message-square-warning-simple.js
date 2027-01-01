// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-square-warning-simple",
  label: "Message square warning simple",
  group: "Basic messages",
  story: "Bubble swells, warning wobbles",
  color: "#16B8A6",
  body: "ui",
  size: 1.1,
  simple: "message-square-warning",
  line: `<g data-part="bubble"><path class="s n" d="M30 33.5 L17 33.5 L9.5 40 L9.5 33.5 L9.02 33.47 L8.08 33.24 L7.64 33.04 L6.85 32.49 L6.21 31.77 L5.96 31.36 L5.62 30.46 L5.53 29.98 L5.5 9.5 L5.62 8.54 L5.96 7.64 L6.51 6.85 L7.23 6.21 L8.08 5.76 L9.02 5.53 L9.5 5.5 L33.5 5.5 L34.46 5.62 L35.36 5.96 L35.77 6.21 L36.49 6.85 L37.04 7.64 L37.38 8.54 L37.47 9.02 L37.5 21.5 L36.79 21.85 L36.1 21.86 L34.73 22.05 L33.46 22.67 L32.29 23.38 L31.33 24.47 L30.93 25.08 L30.37 26.5 L30.14 28.08 L30.1 32.76 L30.17 33.21 Z"/><path d="M30 33.5 L17 33.5 L9.5 40 L9.5 33.5 L8.78 33.43 L8.08 33.24 L7.43 32.92 L6.85 32.49 L6.35 31.97 L5.96 31.36 L5.68 30.69 L5.53 29.98 L5.5 9.5 L5.57 8.78 L5.68 8.31 L6.08 7.43 L6.67 6.67 L7.43 6.08 L8.31 5.68 L9.26 5.51 L33.5 5.5 L34.22 5.57 L35.14 5.85 L35.97 6.35 L36.65 7.03 L37.15 7.86 L37.38 8.54 L37.47 9.02 L37.5 21.75"/></g><g data-part="mark"><path d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z" fill="#16B8A6" stroke="#16B8A6"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#16B8A6"/><circle cx="36.5" cy="43.4" r="2.5" fill="#16B8A6"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
