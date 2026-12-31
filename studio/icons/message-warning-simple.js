// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-warning-simple",
  label: "Message warning simple",
  group: "Messages",
  story: "Bubble pops, warning wobbles",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-warning",
  line: `<g data-part="bubble"><path class="s n" d="M30 33 L21 33 L12 39.5 L12 33 L10.51 32.84 L9.55 32.56 L8.65 32.14 L7.42 31.29 L6.71 30.58 L6.11 29.78 L5.63 28.91 L5.16 27.49 L5 26 L5.02 11.5 L5.28 10.03 L5.86 8.65 L6.71 7.42 L7.42 6.71 L8.22 6.11 L9.55 5.44 L10.51 5.16 L11.5 5.02 L32.5 5.02 L33.49 5.16 L34.91 5.63 L36.19 6.4 L36.95 7.05 L37.6 7.81 L38.14 8.65 L38.72 10.03 L38.93 11 L39 12 L39 22 L38.27 22.05 L36.85 21.85 L36.14 21.85 L34.72 22.06 L32.78 23.04 L31.68 24.01 L30.82 25.24 L30.51 25.96 L30.16 27.57 L30.11 31.15 L30.16 32.67 Z"/><path d="M30 33 L21 33 L12 39.5 L12 33 L10.76 32.89 L9.55 32.56 L8.43 32.02 L7.42 31.29 L6.71 30.58 L5.98 29.57 L5.44 28.45 L5.11 27.24 L5 26 L5.02 11.5 L5.22 10.27 L5.53 9.32 L5.98 8.43 L6.71 7.42 L7.61 6.55 L8.22 6.11 L8.87 5.74 L10.03 5.28 L10.76 5.11 L11.5 5.02 L32.25 5 L33.49 5.16 L34.21 5.36 L34.91 5.63 L35.57 5.98 L36.19 6.4 L36.77 6.88 L37.29 7.42 L37.75 8.01 L38.14 8.65 L38.47 9.32 L38.78 10.27 L38.93 11 L39 11.75 L39 22.25"/></g><g data-part="mark"><path d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#8B6CFF"/><circle cx="36.5" cy="43.4" r="2.5" fill="#8B6CFF"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
