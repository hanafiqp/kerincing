// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-bell-simple",
  label: "Message bell simple",
  group: "Message actions",
  story: "Bubble pops, bell rings",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-bell",
  line: `<g data-part="bubble"><path class="s n" d="M24 33 L21 33 L12 39.5 L12 33 L10.51 32.84 L9.55 32.56 L8.65 32.14 L7.42 31.29 L6.71 30.58 L5.86 29.35 L5.44 28.45 L5.07 27 L5 26 L5.02 11.5 L5.16 10.51 L5.44 9.55 L6.11 8.22 L6.71 7.42 L7.81 6.4 L9.09 5.63 L10.51 5.16 L11.5 5.02 L32 5 L33.49 5.16 L34.91 5.63 L35.78 6.11 L36.58 6.71 L37.6 7.81 L38.14 8.65 L38.56 9.55 L38.84 10.51 L38.98 11.5 L39 22 L36.42 21.9 L33.85 22.14 L31.37 22.82 L29.84 23.6 L29.14 24.09 L27.85 25.19 L26.28 27.13 L25.19 29.32 L24.77 30.86 L24.55 32.39 Z"/><path d="M24.25 33 L21 33 L12 39.5 L12 33 L10.76 32.89 L9.55 32.56 L8.43 32.02 L7.42 31.29 L6.55 30.39 L5.86 29.35 L5.36 28.21 L5.07 27 L5 26 L5 12 L5.07 11 L5.22 10.27 L5.44 9.55 L5.98 8.43 L6.4 7.81 L6.88 7.23 L7.81 6.4 L8.65 5.86 L9.79 5.36 L10.76 5.11 L11.75 5 L32.25 5 L33 5.07 L33.73 5.22 L34.45 5.44 L35.13 5.74 L35.78 6.11 L36.39 6.55 L36.95 7.05 L37.45 7.61 L37.89 8.22 L38.26 8.87 L38.56 9.55 L38.78 10.27 L38.93 11 L39 11.75 L39 22"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z"/><path d="M35 45.2 H38"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z"/></g><path class="gap b" d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z"/><path class="gap i" d="M35 45.2 H38"/><g data-part="mark"><path class="i" d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z"/><path class="i" d="M35 45.2 H38"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><path d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 45.2 H38" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z" fill="none" stroke="#8B6CFF"/><path d="M35 45.2 H38" fill="none" stroke="#8B6CFF"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 18, cycles: 3, tone: "none", sfx: "bike-bell", delay: 150}],
};
