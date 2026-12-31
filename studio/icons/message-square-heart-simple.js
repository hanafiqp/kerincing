// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-square-heart-simple",
  label: "Message square heart simple",
  group: "Basic messages",
  story: "Bubble swells, heart beats",
  color: "#16B8A6",
  body: "ui",
  size: 1.1,
  simple: "message-square-heart",
  line: `<g data-part="bubble"><path class="s n" d="M23 33.5 L17 33.5 L9.5 40 L9.5 33.5 L9.02 33.47 L8.08 33.24 L7.64 33.04 L6.85 32.49 L6.21 31.77 L5.96 31.36 L5.62 30.46 L5.53 29.98 L5.5 9.5 L5.62 8.54 L5.96 7.64 L6.51 6.85 L7.23 6.21 L8.08 5.76 L9.02 5.53 L9.5 5.5 L33.98 5.53 L34.92 5.76 L35.77 6.21 L36.49 6.85 L36.79 7.23 L37.04 7.64 L37.38 8.54 L37.5 9.5 L37.5 25 L36.81 25.23 L36.14 25.23 L34.02 24.86 L32.57 24.92 L30.39 25.36 L28.31 26.27 L27.07 27.14 L25.91 28.16 L25.42 28.74 L24.52 29.99 L23.86 31.38 L23.35 32.82 Z"/><path d="M23 33.5 L17 33.5 L9.5 40 L9.5 33.5 L8.78 33.43 L8.08 33.24 L7.43 32.92 L6.85 32.49 L6.35 31.97 L5.85 31.14 L5.62 30.46 L5.51 29.74 L5.51 9.26 L5.68 8.31 L6.08 7.43 L6.67 6.67 L7.43 6.08 L8.31 5.68 L8.78 5.57 L9.5 5.5 L33.5 5.5 L34.22 5.57 L34.69 5.68 L35.57 6.08 L36.33 6.67 L36.92 7.43 L37.24 8.08 L37.47 9.02 L37.5 25"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M9.5 5.5 H33.5 A4 4 0 0 1 37.5 9.5 V29.5 A4 4 0 0 1 33.5 33.5 H17 L9.5 40 V33.5 H9.5 A4 4 0 0 1 5.5 29.5 V9.5 A4 4 0 0 1 9.5 5.5 Z" fill="#16B8A6" stroke="#16B8A6"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#16B8A6"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
