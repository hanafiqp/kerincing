// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-map-pin-simple",
  label: "Message map pin simple",
  group: "Message actions",
  story: "Bubble pops, pin lands",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-map-pin",
  line: `<g data-part="bubble"><path class="s n" d="M23 33 L21 33 L12 39.5 L12 33 L10.51 32.84 L9.55 32.56 L8.65 32.14 L7.42 31.29 L6.71 30.58 L6.11 29.78 L5.63 28.91 L5.16 27.49 L5 26 L5.02 11.5 L5.28 10.03 L5.63 9.09 L6.11 8.22 L6.71 7.42 L7.42 6.71 L8.65 5.86 L10.03 5.28 L11 5.07 L12 5 L32 5 L33 5.07 L33.97 5.28 L35.35 5.86 L36.58 6.71 L37.6 7.81 L38.14 8.65 L38.56 9.55 L38.84 10.51 L38.98 11.5 L39 21.5 L36.31 21.35 L34.52 21.48 L33.63 21.62 L31.08 22.46 L29.51 23.29 L28.11 24.38 L26.81 25.53 L25.73 26.89 L25.26 27.61 L24.46 29.11 L23.86 30.67 L23.45 32.28 Z"/><path d="M23.25 33 L21 33 L12 39.5 L12 33 L11 32.93 L10.03 32.72 L9.32 32.47 L8.43 32.02 L7.81 31.6 L7.05 30.95 L6.4 30.19 L5.98 29.57 L5.63 28.91 L5.28 27.97 L5.11 27.24 L5 26.25 L5.02 11.5 L5.11 10.76 L5.28 10.03 L5.53 9.32 L5.86 8.65 L6.25 8.01 L6.71 7.42 L7.23 6.88 L7.81 6.4 L8.65 5.86 L9.79 5.36 L10.76 5.11 L11.75 5 L32.25 5 L33 5.07 L33.73 5.22 L34.45 5.44 L35.13 5.74 L35.78 6.11 L36.39 6.55 L36.95 7.05 L37.45 7.61 L37.89 8.22 L38.26 8.87 L38.56 9.55 L38.78 10.27 L38.93 11 L39 11.75 L39 21.5"/></g><g data-part="mark"><path class="s ac" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z"/></g><path class="gap b" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><path class="gap b" d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z"/><g data-part="mark"><path class="i" d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z"/><circle class="pt" cx="36.5" cy="34.6" r="2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.5 34.6 A2 2 0 0 1 36.5 36.6 A2 2 0 0 1 34.5 34.6 A2 2 0 0 1 36.5 32.6 A2 2 0 0 1 38.5 34.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 45.2 C32 41 29.6 38 29.6 34.6 A6.9 6.9 0 0 1 43.4 34.6 C43.4 38 41 41 36.5 45.2 Z" fill="none" stroke="#8B6CFF"/><circle cx="36.5" cy="34.6" r="2" fill="#8B6CFF"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop"}, {part: "mark", verb: "slide", by: [0, -4], hold: 70, sfx: "drop", delay: 150}],
};
