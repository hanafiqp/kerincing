// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "copy-off-simple",
  label: "Copy off simple",
  group: "Basic documents",
  story: "Pages shuffle, line strikes it out",
  color: "#3D7BFF",
  accent: "#FF5263",
  body: "paper",
  size: 0.8,
  simple: "copy-off",
  line: `<g data-part="copy"><path class="s" d="M25.25 16 L36 16 L36.74 16.05 L37.71 16.25 L38.64 16.61 L39.49 17.12 L40.24 17.76 L40.88 18.51 L41.39 19.36 L41.75 20.29 L41.95 21.26 L42 22 L42 32.75"/><path class="s" d="M32.75 42 L22 42 L21.26 41.95 L20.29 41.75 L19.36 41.39 L18.51 40.88 L17.76 40.24 L17.12 39.49 L16.61 38.64 L16.25 37.71 L16.05 36.74 L16 36 L16 25.25"/></g><path d="M32 16 L31.99 11.75 L31.92 11.01 L31.75 10.29 L31.39 9.36 L31.02 8.72 L30.73 8.31 L30.06 7.59 L29.49 7.12 L29.07 6.85 L28.41 6.51 L27.71 6.25 L26.99 6.08 L26.25 6.01 L15.25 6 M6 15.25 L6.01 26.25 L6.08 26.99 L6.25 27.71 L6.51 28.41 L6.85 29.07 L7.27 29.69 L7.59 30.06 L8.31 30.73 L9.14 31.28 L9.59 31.49 L10.29 31.75 L11.01 31.92 L11.75 31.99 L16 32"/><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="copy"><path class="b" d="M22 16 H36 A6 6 0 0 1 42 22 V36 A6 6 0 0 1 36 42 H22 A6 6 0 0 1 16 36 V22 A6 6 0 0 1 22 16 Z"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><path class="i" d="M32 16v-4a6 6 0 0 0-6-6H12a6 6 0 0 0-6 6v14a6 6 0 0 0 6 6h4"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="copy"><path d="M22 16 H36 A6 6 0 0 1 42 22 V36 A6 6 0 0 1 36 42 H22 A6 6 0 0 1 16 36 V22 A6 6 0 0 1 22 16 Z" fill="#3D7BFF" stroke="#3D7BFF"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M32 16v-4a6 6 0 0 0-6-6H12a6 6 0 0 0-6 6v14a6 6 0 0 0 6 6h4" fill="none" stroke="#3D7BFF"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {copy: null, mark: null},
  motion: [{verb: "slide", by: [-3, -3], hold: 50, sfx: "touch", part: "copy"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
