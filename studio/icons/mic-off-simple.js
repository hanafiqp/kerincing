// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mic-off-simple",
  label: "Mic off simple",
  group: "Media controls",
  story: "Mic drops, line strikes it out",
  color: "#6E7BFF",
  accent: "#FF5263",
  body: "metal",
  size: 0.8,
  simple: "mic-off",
  line: `<g data-part="head"><path class="s n" d="M17.86 8.65 L18.71 7.42 L19.42 6.71 L20.22 6.11 L21.55 5.44 L22.51 5.16 L23.5 5.02 L24.5 5.02 L25.49 5.16 L26.91 5.63 L28.19 6.4 L29.29 7.42 L29.89 8.22 L30.37 9.09 L30.72 10.03 L30.93 11 L31 12 L31 21.5 L30.24 21.31 L29.67 20.63 L28.77 19.74 L28.42 19.51 L28.19 19.16 L25.9 16.95 L24.05 15 L19.61 10.6 Z"/><path d="M17.86 8.65 L18.25 8.01 L18.88 7.23 L19.42 6.71 L20.01 6.25 L20.65 5.86 L21.32 5.53 L22.03 5.28 L23 5.07 L23.75 5 L24.75 5.04 L25.49 5.16 L26.21 5.36 L26.91 5.63 L27.57 5.98 L28.19 6.4 L28.95 7.05 L29.75 8.01 L30.26 8.87 L30.64 9.79 L30.93 11 L31 12 L31 21.75"/></g><g data-part="stand"><path d="M9 22 L9.1 23.74 L9.4 25.46 L9.82 26.9 L10.49 28.51 L11.33 30.03 L12.2 31.25 L13.35 32.56 L14.65 33.73 L16.07 34.73 L17.6 35.57 L18.99 36.14 L20.66 36.62 L22.13 36.88 L23.88 37 L25.62 36.91 L27.34 36.62 M37.62 28.28 L38.18 26.9 L38.65 25.22 L38.93 23.49 L39 22 M24 37 L24 43"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="head"><path class="b" d="M24 5 H24 A7 7 0 0 1 31 12 V22 A7 7 0 0 1 24 29 H24 A7 7 0 0 1 17 22 V12 A7 7 0 0 1 24 5 Z"/></g><g data-part="stand"><path class="i" d="M9 22 A15 15 0 0 0 39 22"/><path class="i" d="M24 37 V43"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="head"><path d="M24 5 H24 A7 7 0 0 1 31 12 V22 A7 7 0 0 1 24 29 H24 A7 7 0 0 1 17 22 V12 A7 7 0 0 1 24 5 Z" fill="#6E7BFF" stroke="#6E7BFF"/></g><g data-part="stand"><path d="M9 22 A15 15 0 0 0 39 22" fill="none" stroke="#6E7BFF"/><path d="M24 37 V43" fill="none" stroke="#6E7BFF"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {head: null, stand: null, mark: null},
  motion: [{verb: "press", part: "head", depth: 2, sfx: "click"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
