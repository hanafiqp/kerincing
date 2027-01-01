// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-square-question-simple",
  label: "Message square question simple",
  group: "Basic messages",
  story: "Bubble swells, question tilts",
  color: "#16B8A6",
  body: "ui",
  size: 1.1,
  simple: "message-square-question",
  line: `<g data-part="bubble"><path class="s n" d="M26 33.5 L17 33.5 L9.5 40 L9.5 33.5 L9.02 33.47 L8.08 33.24 L7.64 33.04 L6.85 32.49 L6.21 31.77 L5.96 31.36 L5.62 30.46 L5.53 29.98 L5.5 9.5 L5.62 8.54 L5.76 8.08 L6.21 7.23 L6.85 6.51 L7.23 6.21 L8.08 5.76 L9.02 5.53 L9.5 5.5 L33.98 5.53 L34.46 5.62 L35.36 5.96 L36.15 6.51 L36.49 6.85 L37.04 7.64 L37.38 8.54 L37.5 9.5 L37.5 20 L36.61 20.45 L34.87 20.54 L34.03 20.75 L31.62 21.66 L30.86 22.05 L30.18 22.56 L28.35 24.29 L27.83 24.91 L26.98 26.29 L26.19 28.53 L25.85 30.75 L25.94 32.85 Z"/><path d="M26 33.5 L17 33.5 L9.5 40 L9.5 33.5 L8.78 33.43 L8.08 33.24 L7.43 32.92 L6.85 32.49 L6.35 31.97 L5.85 31.14 L5.62 30.46 L5.51 29.74 L5.51 9.26 L5.57 8.78 L5.76 8.08 L6.08 7.43 L6.51 6.85 L7.23 6.21 L7.86 5.85 L8.54 5.62 L9.26 5.51 L33.5 5.5 L34.22 5.57 L35.14 5.85 L35.97 6.35 L36.65 7.03 L37.15 7.86 L37.43 8.78 L37.5 9.5 L37.5 20.25"/></g><g data-part="mark"><path d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><circle class="pt" cx="36.5" cy="43.6" r="2.3"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z"/></g><path class="gap i" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><path class="gap b" d="M38.8 43.6 A2.3 2.3 0 0 1 36.5 45.9 A2.3 2.3 0 0 1 34.2 43.6 A2.3 2.3 0 0 1 36.5 41.3 A2.3 2.3 0 0 1 38.8 43.6 Z"/><g data-part="mark"><path class="i" d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6"/><circle class="pt" cx="36.5" cy="43.6" r="2.3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z" fill="#16B8A6" stroke="#16B8A6"/></g><path d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M38.8 43.6 A2.3 2.3 0 0 1 36.5 45.9 A2.3 2.3 0 0 1 34.2 43.6 A2.3 2.3 0 0 1 36.5 41.3 A2.3 2.3 0 0 1 38.8 43.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M32.2 31.6 A4.4 4.4 0 1 1 38.4 35.2 C37.1 35.9 36.5 36.6 36.5 37.6" fill="none" stroke="#16B8A6"/><circle cx="36.5" cy="43.6" r="2.3" fill="#16B8A6"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150}],
};
