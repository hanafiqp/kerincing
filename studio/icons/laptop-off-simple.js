// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "laptop-off-simple",
  label: "Laptop off simple",
  group: "Basic devices",
  story: "Laptop taps, line strikes it out",
  color: "#5B6CFF",
  accent: "#FF5263",
  body: "plastic",
  size: 0.9,
  simple: "laptop-off",
  line: `<g data-part="base"><path class="s" d="M17.75 8.5 L35.74 8.51 L36.46 8.62 L37.14 8.85 L37.77 9.21 L38.33 9.67 L38.79 10.23 L39.15 10.86 L39.43 11.78 L39.5 12.5 L39.49 27.24 L39.43 27.72 L39.24 28.42 L39.04 28.86 L38.65 29.47"/><path d="M21.75 31 L12.02 30.97 L11.31 30.82 L10.86 30.65 L10.23 30.29 L9.67 29.83 L9.21 29.27 L8.85 28.64 L8.68 28.19 L8.53 27.48 L8.5 17.75"/><path d="M4.5 39 L29.75 39"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M12.5 8.5 H35.5 A4 4 0 0 1 39.5 12.5 V27 A4 4 0 0 1 35.5 31 H12.5 A4 4 0 0 1 8.5 27 V12.5 A4 4 0 0 1 12.5 8.5 Z"/><path class="i" d="M4.5 39 H43.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M12.5 8.5 H35.5 A4 4 0 0 1 39.5 12.5 V27 A4 4 0 0 1 35.5 31 H12.5 A4 4 0 0 1 8.5 27 V12.5 A4 4 0 0 1 12.5 8.5 Z" fill="#5B6CFF" stroke="#5B6CFF"/><path d="M4.5 39 H43.5" fill="none" stroke="#5B6CFF"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "touch", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
