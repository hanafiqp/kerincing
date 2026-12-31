// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-circle-off-simple",
  label: "Message circle off simple",
  group: "Round messages",
  story: "Bubble pops, line strikes it out",
  color: "#16B8C4",
  accent: "#FF5263",
  body: "ui",
  size: 0.9,
  simple: "message-circle-off",
  line: `<g data-part="face1"><path class="s" d="M27.72 37 L26.05 37.51 L24.34 37.84 L22.6 37.99 L20.85 37.95 L19.12 37.73 L17.42 37.33 L15.78 36.75 L14.2 36 L5.8 38.5 L8 30.4 L7.49 29.54 L7.03 28.66 L6.62 27.75 L6.27 26.81 L5.98 25.86 L5.75 24.89 L5.48 23.16 L5.39 21.42 L5.43 20.42 L5.52 19.43 L5.68 18.44 L5.89 17.47 L6.17 16.51 L6.5 15.57"/><path class="s" d="M15.44 6.31 L16.61 5.87 L17.8 5.52 L19.02 5.25 L20.26 5.08 L21.5 5 L22.75 5.01 L23.99 5.11 L25.22 5.3 L26.44 5.59 L27.63 5.96 L28.78 6.43 L29.9 6.98 L30.98 7.61 L31.8 8.17 L32.78 8.94 L33.7 9.79 L34.55 10.7 L35.18 11.47 L35.9 12.49 L36.54 13.56 L37.1 14.68 L37.57 15.83 L37.95 17.02 L38.25 18.23 L38.45 19.46 L38.55 20.7 L38.57 21.95 L38.49 23.19 L38.31 24.43 L38.04 25.65 L37.69 26.84 L37.24 28"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M22 5 A16.5 16.5 0 1 1 14.2 36 L5.8 38.5 L8 30.4 A16.5 16.5 0 0 1 22 5 Z" fill="#16B8C4" stroke="#16B8C4"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {face1: null, mark: null},
  motion: [{verb: "pop", part: "face1", scale: 1.1, origin: "10% 95%", sfx: "pop"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
