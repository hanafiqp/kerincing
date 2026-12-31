// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "dns-simple",
  label: "Dns simple",
  group: "Infrastructure",
  story: "Turns a name into a number",
  color: "#2FC274",
  body: "ui",
  size: 0.6,
  simple: "dns",
  line: `<g data-part="globe"><path class="liq" d="M9 19.5 A15 15 0 0 1 39 19.5 M17 19.5 C17 13 20 7.5 24 4.5 C28 7.5 31 13 31 19.5"/></g><g data-part="plate"><path class="liq" d="M4.2 27.5 L4.2 42 M4.2 27.5 L7.6 27.5 L8.51 27.61 L9.88 28.09 L11.12 28.93 L12.16 30.09 L12.94 31.5 L13.43 33.08 L13.6 34.75 L13.43 36.42 L12.94 38 L12.16 39.41 L11.12 40.57 L9.88 41.41 L8.51 41.89 L7.6 42 L4.2 42 M19.3 42 L19.3 27.5 L28.7 42 L28.7 27.5 M43.44 29.71 L42.24 28.43 L40.47 27.66 L38.46 27.53 L36.55 28.08 L35.12 29.19 L34.4 30.68 L34.54 32.26 L35.5 33.65 L37.12 34.6 L39.1 34.94 L41.08 34.99 L42.7 35.94 L43.66 37.34 L43.8 38.92 L43.08 40.4 L41.65 41.52 L39.74 42.06 L37.73 41.94 L35.96 41.17 L34.76 39.89"/></g>`,
  glyph: `<g data-part="globe"><path class="i o" d="M9 19.5 A15 15 0 0 1 39 19.5"/><path class="i o" d="M17 19.5 C17 13 20 7.5 24 4.5 C28 7.5 31 13 31 19.5"/></g><g data-part="plate"><path class="i o" d="M4.2 27.5 L4.2 42"/><path class="i o" d="M4.2 27.5 L7.6 27.5 L8.51 27.61 L9.88 28.09 L11.12 28.93 L12.16 30.09 L12.94 31.5 L13.43 33.08 L13.6 34.75 L13.43 36.42 L12.94 38 L12.16 39.41 L11.12 40.57 L9.88 41.41 L8.51 41.89 L7.6 42 L4.2 42"/><path class="i o" d="M19.3 42 L19.3 27.5 L28.7 42 L28.7 27.5"/><path class="i o" d="M43.44 29.71 L42.24 28.43 L40.47 27.66 L38.46 27.53 L36.55 28.08 L35.12 29.19 L34.4 30.68 L34.54 32.26 L35.5 33.65 L37.12 34.6 L39.1 34.94 L41.08 34.99 L42.7 35.94 L43.66 37.34 L43.8 38.92 L43.08 40.4 L41.65 41.52 L39.74 42.06 L37.73 41.94 L35.96 41.17 L34.76 39.89"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="globe"><path d="M9 19.5 A15 15 0 0 1 39 19.5" fill="none" stroke="#2FC274" stroke-width="4.8"/><path d="M17 19.5 C17 13 20 7.5 24 4.5 C28 7.5 31 13 31 19.5" fill="none" stroke="#2FC274" stroke-width="4.8"/></g><g data-part="plate"><path d="M4.2 27.5 L4.2 42" fill="none" stroke="#2FC274" stroke-width="4.8"/><path d="M4.2 27.5 L7.6 27.5 L8.51 27.61 L9.88 28.09 L11.12 28.93 L12.16 30.09 L12.94 31.5 L13.43 33.08 L13.6 34.75 L13.43 36.42 L12.94 38 L12.16 39.41 L11.12 40.57 L9.88 41.41 L8.51 41.89 L7.6 42 L4.2 42" fill="none" stroke="#2FC274" stroke-width="4.8"/><path d="M19.3 42 L19.3 27.5 L28.7 42 L28.7 27.5" fill="none" stroke="#2FC274" stroke-width="4.8"/><path d="M43.44 29.71 L42.24 28.43 L40.47 27.66 L38.46 27.53 L36.55 28.08 L35.12 29.19 L34.4 30.68 L34.54 32.26 L35.5 33.65 L37.12 34.6 L39.1 34.94 L41.08 34.99 L42.7 35.94 L43.66 37.34 L43.8 38.92 L43.08 40.4 L41.65 41.52 L39.74 42.06 L37.73 41.94 L35.96 41.17 L34.76 39.89" fill="none" stroke="#2FC274" stroke-width="4.8"/></g></g></svg>`,
  parts: {globe: null, plate: null},
  motion: [{verb: "press", part: "plate", depth: 1.6, sfx: "query"}, {verb: "pop", part: "globe", scale: 1.06, sfx: "none"}],
};
