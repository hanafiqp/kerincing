// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "search-off-simple",
  label: "Search off simple",
  group: "Find & link",
  story: "Lens looks round, line strikes it out",
  color: "#2F9BFF",
  body: "glass",
  size: 0.8,
  simple: "search-off",
  line: `<g data-part="base"><path class="liq" d="M25.62 34.74 L24.67 35.03 L23.71 35.25 L22.73 35.4 L21.74 35.48 L20.75 35.5 L19.76 35.45 L18.78 35.33 L17.81 35.14 L16.61 34.82 L15.68 34.49 L14.77 34.09 L13.89 33.64 L13.05 33.12 L12.24 32.55 L11.47 31.93 L10.75 31.25 L10.07 30.53 L9.45 29.76 L8.88 28.95 L8.36 28.11 L7.91 27.23 L7.51 26.32 L7.18 25.39 L6.91 24.43 L6.71 23.46 L6.58 22.48 L6.51 21.5 L6.52 20.26 L6.6 19.27 L6.75 18.29 L6.97 17.33 L7.26 16.38 M16.38 7.26 L17.33 6.97 L18.29 6.75 L19.27 6.6 L20.26 6.52 L21.25 6.5 L22.24 6.55 L23.22 6.67 L24.19 6.86 L25.15 7.11 L26.09 7.42 L27 7.8 L27.89 8.24 L28.74 8.74 L29.76 9.45 L30.53 10.07 L31.25 10.75 L31.93 11.47 L32.55 12.24 L33.12 13.05 L33.64 13.89 L34.09 14.77 L34.58 15.91 L34.89 16.85 L35.14 17.81 L35.33 18.78 L35.45 19.76 L35.5 20.75 L35.48 21.74 L35.4 22.73 L35.25 23.71 L35.03 24.67 L34.74 25.62"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="base"><path class="i o" d="M35.5 21 A14.5 14.5 0 0 1 21 35.5 A14.5 14.5 0 0 1 6.5 21 A14.5 14.5 0 0 1 21 6.5 A14.5 14.5 0 0 1 35.5 21 Z"/><path class="i o" d="M31.5 31.5 L42 42"/></g><g data-part="mark"><path class="i o" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="base"><path d="M35.5 21 A14.5 14.5 0 0 1 21 35.5 A14.5 14.5 0 0 1 6.5 21 A14.5 14.5 0 0 1 21 6.5 A14.5 14.5 0 0 1 35.5 21 Z" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M31.5 31.5 L42 42" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, -2], hold: 50, material: "whoosh", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
