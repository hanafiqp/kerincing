// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bar-chart-off-simple",
  label: "Bar chart off simple",
  group: "Chart actions",
  story: "Bars grow, line strikes it out",
  color: "#3B82F6",
  accent: "#FF5263",
  body: "ui",
  size: 0.6,
  simple: "bar-chart-off",
  line: `<g data-part="base"><path class="s n" d="M34 24.5 L34.04 18.53 L34.15 18.07 L34.57 17.24 L35.24 16.57 L36.07 16.15 L37 16 L40 16 L40.93 16.15 L41.36 16.33 L42.12 16.88 L42.67 17.64 L42.96 18.53 L43 33.5 L41.31 32.3 L34.05 25 Z"/><path class="s" d="M8 25 H11 A3 3 0 0 1 14 28 V39 A3 3 0 0 1 11 42 H8 A3 3 0 0 1 5 39 V28 A3 3 0 0 1 8 25 Z"/><path d="M28.5 37.75 L28.49 39.25 L28.41 39.74 L28.25 40.21 L27.87 40.84 L27.53 41.21 L27.14 41.51 L26.71 41.75 L26.24 41.91 L25.75 41.99 L22.25 41.99 L21.76 41.91 L21.29 41.75 L20.86 41.51 L20.47 41.21 L20.13 40.84 L19.75 40.21 L19.59 39.74 L19.51 39.25 L19.5 28.75 M19.5 10.25 L19.51 8.75 L19.59 8.26 L19.75 7.79 L19.99 7.36 L20.29 6.97 L20.66 6.63 L21.29 6.25 L21.76 6.09 L22.25 6.01 L25.75 6.01 L26.24 6.09 L26.71 6.25 L27.14 6.49 L27.53 6.79 L27.87 7.16 L28.25 7.79 L28.41 8.26 L28.49 8.75 L28.5 19.25"/><path d="M34 24.75 L34.01 18.75 L34.16 18.03 L34.36 17.57 L34.63 17.16 L34.97 16.79 L35.57 16.36 L36.03 16.16 L36.51 16.04 L37 16 L40 16 L40.49 16.04 L41.21 16.25 L41.84 16.63 L42.21 16.97 L42.51 17.36 L42.75 17.79 L42.91 18.26 L42.99 18.75 L43 33.75"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M22.5 6 H25.5 A3 3 0 0 1 28.5 9 V39 A3 3 0 0 1 25.5 42 H22.5 A3 3 0 0 1 19.5 39 V9 A3 3 0 0 1 22.5 6 Z"/><path class="b" d="M37 16 H40 A3 3 0 0 1 43 19 V39 A3 3 0 0 1 40 42 H37 A3 3 0 0 1 34 39 V19 A3 3 0 0 1 37 16 Z"/><path class="b" d="M8 25 H11 A3 3 0 0 1 14 28 V39 A3 3 0 0 1 11 42 H8 A3 3 0 0 1 5 39 V28 A3 3 0 0 1 8 25 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M22.5 6 H25.5 A3 3 0 0 1 28.5 9 V39 A3 3 0 0 1 25.5 42 H22.5 A3 3 0 0 1 19.5 39 V9 A3 3 0 0 1 22.5 6 Z" fill="#3B82F6" stroke="#3B82F6"/><path d="M37 16 H40 A3 3 0 0 1 43 19 V39 A3 3 0 0 1 40 42 H37 A3 3 0 0 1 34 39 V19 A3 3 0 0 1 37 16 Z" fill="#3B82F6" stroke="#3B82F6"/><path d="M8 25 H11 A3 3 0 0 1 14 28 V39 A3 3 0 0 1 11 42 H8 A3 3 0 0 1 5 39 V28 A3 3 0 0 1 8 25 Z" fill="#3B82F6" stroke="#3B82F6"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "count", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
