// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-off-simple",
  label: "Message off simple",
  group: "Messages",
  story: "Bubble pops, line strikes it out",
  color: "#8B6CFF",
  accent: "#FF5263",
  body: "ui",
  size: 1,
  simple: "message-off",
  line: `<g data-part="bubble"><path class="s" d="M14.25 5 L32 5 L32.75 5.04 L33.97 5.28 L35.13 5.74 L36.19 6.4 L36.95 7.05 L37.75 8.01 L38.37 9.09 L38.78 10.27 L38.98 11.5 L39 26.25 L38.93 27 L38.78 27.73 L38.56 28.45 L38.26 29.13"/><path class="s" d="M23.75 33 L21 33 L12 39.5 L12 33 L10.76 32.89 L9.79 32.64 L8.65 32.14 L7.81 31.6 L6.88 30.77 L6.25 29.99 L5.63 28.91 L5.28 27.97 L5.11 27.24 L5 26.25 L5 14.25"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M12 5 H32 A7 7 0 0 1 39 12 V26 A7 7 0 0 1 32 33 H21 L12 39.5 V33 H12 A7 7 0 0 1 5 26 V12 A7 7 0 0 1 12 5 Z" fill="#8B6CFF" stroke="#8B6CFF"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {bubble: null, mark: null},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
