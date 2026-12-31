// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-mic-simple",
  label: "Message mic simple",
  group: "Message actions",
  story: "Bubble pops, mic taps",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-mic",
  line: `<g data-part="bubble"><path class="s n" d="M23 33 L21 33 L12 39.5 L12 33 L10.51 32.84 L9.55 32.56 L8.65 32.14 L7.42 31.29 L6.71 30.58 L5.86 29.35 L5.44 28.45 L5.07 27 L5 26 L5.02 11.5 L5.28 10.03 L5.63 9.09 L6.11 8.22 L7.05 7.05 L8.22 6.11 L9.09 5.63 L10.51 5.16 L11.5 5.02 L32.5 5.02 L33.97 5.28 L35.35 5.86 L36.58 6.71 L37.29 7.42 L37.89 8.22 L38.37 9.09 L38.72 10.03 L38.98 11.5 L39 23 L38.15 23.09 L37.33 23.02 L36.51 23.1 L35.69 23.02 L34.87 23.09 L33.25 23.37 L32.48 23.68 L31.1 24.59 L26.68 28.88 L24.95 30.42 L23.95 31.66 L23.64 32.38 Z"/><path d="M23.25 33 L21 33 L12 39.5 L12 33 L11 32.93 L10.03 32.72 L9.32 32.47 L8.43 32.02 L7.61 31.45 L6.88 30.77 L6.4 30.19 L5.86 29.35 L5.53 28.68 L5.28 27.97 L5.11 27.24 L5 26.25 L5 12 L5.04 11.25 L5.16 10.51 L5.36 9.79 L5.63 9.09 L5.98 8.43 L6.4 7.81 L6.88 7.23 L7.61 6.55 L8.22 6.11 L9.09 5.63 L10.03 5.28 L11 5.07 L12 5 L32.25 5 L33.24 5.11 L33.97 5.28 L34.68 5.53 L35.35 5.86 L35.99 6.25 L36.58 6.71 L37.12 7.23 L37.6 7.81 L38.02 8.43 L38.37 9.09 L38.64 9.79 L38.84 10.51 L38.96 11.25 L39 12 L39 23"/></g><g data-part="mark"><path class="s ac liq" d="M35.3 29.4 H37.7 V35 H35.3 Z"/><path d="M29.4 35 A7.1 7.1 0 0 0 43.6 35 M36.5 42.1 V45.4"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z"/></g><path class="gap b" d="M29.4 35 L35.3 29.4 H37.7 L43.6 35 A7.1 7.1 0 0 1 29.4 35 Z"/><path class="gap b" d="M35.3 29.4 H37.7 V35 H35.3 Z"/><path class="gap i" d="M29.4 35 A7.1 7.1 0 0 0 43.6 35"/><path class="gap i" d="M36.5 42.1 V45.4"/><g data-part="mark"><path class="b" d="M35.3 29.4 H37.7 V35 H35.3 Z"/><path class="i" d="M29.4 35 A7.1 7.1 0 0 0 43.6 35"/><path class="i" d="M36.5 42.1 V45.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><path d="M29.4 35 L35.3 29.4 H37.7 L43.6 35 A7.1 7.1 0 0 1 29.4 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35.3 29.4 H37.7 V35 H35.3 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29.4 35 A7.1 7.1 0 0 0 43.6 35" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M36.5 42.1 V45.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M35.3 29.4 H37.7 V35 H35.3 Z" fill="#8B6CFF" stroke="#8B6CFF"/><path d="M29.4 35 A7.1 7.1 0 0 0 43.6 35" fill="none" stroke="#8B6CFF"/><path d="M36.5 42.1 V45.4" fill="none" stroke="#8B6CFF"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop"}, {part: "mark", verb: "press", depth: 1.8, sfx: "pop", delay: 150}],
};
