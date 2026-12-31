// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-clock-simple",
  label: "Message clock simple",
  group: "Messages",
  story: "Bubble pops, hands tick",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-clock",
  line: `<g data-part="bubble"><path class="s n" d="M19.43 34.13 L12 39.5 L12 33 L11 32.93 L10.03 32.72 L8.65 32.14 L7.81 31.6 L7.05 30.95 L6.4 30.19 L5.86 29.35 L5.44 28.45 L5.16 27.49 L5 26 L5 12 L5.07 11 L5.44 9.55 L5.86 8.65 L6.4 7.81 L7.05 7.05 L7.81 6.4 L8.65 5.86 L9.55 5.44 L10.51 5.16 L11.5 5.02 L32 5 L33 5.07 L34.45 5.44 L35.78 6.11 L36.95 7.05 L37.89 8.22 L38.37 9.09 L38.72 10.03 L38.98 11.5 L39 20 L37.88 19.97 L35.73 19.72 L34.64 19.7 L32.48 19.91 L30.37 20.42 L29.34 20.78 L27.39 21.73 L26.47 22.3 L25.59 22.94 L23.97 24.39 L22.58 26.06 L21.98 26.96 L21.44 27.91 L20.58 29.9 L20 31.99 L19.82 33.06 Z"/><path d="M19.6 34.01 L12 39.5 L12 33 L11 32.93 L10.03 32.72 L9.09 32.37 L8.01 31.75 L7.23 31.12 L6.55 30.39 L5.98 29.57 L5.53 28.68 L5.16 27.49 L5 26.25 L5 12 L5.04 11.25 L5.16 10.51 L5.36 9.79 L5.63 9.09 L5.98 8.43 L6.4 7.81 L6.88 7.23 L7.81 6.4 L8.65 5.86 L9.79 5.36 L10.76 5.11 L11.75 5 L32.25 5 L33.49 5.16 L34.21 5.36 L34.91 5.63 L35.57 5.98 L36.19 6.4 L36.77 6.88 L37.29 7.42 L37.75 8.01 L38.14 8.65 L38.47 9.32 L38.72 10.03 L38.89 10.76 L39 11.75 L39 20"/></g><g data-part="mark"><path class="s ac" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z"/></g><path class="gap b" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><path class="gap i" d="M35 30.8 V35.4 L38 37.4"/><g data-part="mark"><path class="i" d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z"/><g data-part="hands"><path class="i" d="M35 30.8 V35.4 L38 37.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M44 35 A9 9 0 0 1 35 44 A9 9 0 0 1 26 35 A9 9 0 0 1 35 26 A9 9 0 0 1 44 35 Z" fill="none" stroke="#8B6CFF"/><g data-part="hands"><path d="M35 30.8 V35.4 L38 37.4" fill="none" stroke="#8B6CFF"/></g></g></g></svg>`,
  parts: {bubble: null, mark: null, hands: "mark"},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop"}, {verb: "spin", part: "hands", pivot: [24.9, 21.5], style: "tick", step: 90, steps: 4, delay: 50}],
};
