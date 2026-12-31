// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "radio-off-simple",
  label: "Radio off simple",
  group: "Basic devices",
  story: "Radio crackles, line strikes it out",
  color: "#F25F5C",
  accent: "#FFC83D",
  body: "wood",
  size: 1.1,
  simple: "radio-off",
  line: `<g data-part="base"><path class="s" d="M32.75 42 L9.25 41.99 L8.52 41.9 L7.59 41.62 L6.72 41.16 L5.96 40.54 L5.34 39.78 L4.98 39.14 L4.65 38.21 L4.51 37.25 L4.51 20.75 L4.6 20.02 L4.72 19.55 L4.98 18.86 L5.34 18.22 L5.8 17.64 L6.33 17.13 L6.72 16.84 L7.36 16.48"/><path d="M25.25 16 L38.99 16.02 L39.71 16.15 L40.64 16.48 L41.28 16.84 L42.04 17.46 L42.66 18.22 L43.02 18.86 L43.35 19.79 L43.48 20.51 L43.5 34.25"/><path d="M20.98 11.71 L34 5.5"/><path d="M20.45 29.73 L20.35 30.21 L20.12 30.91 L19.79 31.57 L19.37 32.17 L18.86 32.7 L18.28 33.16 L17.86 33.41 L17.18 33.71 L16.48 33.9 L15.75 33.99 L15.25 33.99 L14.52 33.9 L13.82 33.71 L13.14 33.41 L12.52 33.02 L11.96 32.54 L11.48 31.98 L11.09 31.36 L10.79 30.68 L10.6 29.98 L10.51 29.25 L10.51 28.75 L10.6 28.02 L10.79 27.32 L11.09 26.64 L11.34 26.22 L11.8 25.64 L12.33 25.13 L12.72 24.84 L13.36 24.48 L14.05 24.22 L14.77 24.05"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.5 16 H38.5 A5 5 0 0 1 43.5 21 V37 A5 5 0 0 1 38.5 42 H9.5 A5 5 0 0 1 4.5 37 V21 A5 5 0 0 1 9.5 16 Z"/><path class="i" d="M12 16 L34 5.5"/><path class="ko i" d="M20.5 29 A5 5 0 0 1 15.5 34 A5 5 0 0 1 10.5 29 A5 5 0 0 1 15.5 24 A5 5 0 0 1 20.5 29 Z"/><path class="ko i" d="M28 25 H36"/><path class="ko i" d="M28 33 H36"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.5 16 H38.5 A5 5 0 0 1 43.5 21 V37 A5 5 0 0 1 38.5 42 H9.5 A5 5 0 0 1 4.5 37 V21 A5 5 0 0 1 9.5 16 Z" fill="#F25F5C" stroke="#F25F5C"/><path d="M12 16 L34 5.5" fill="none" stroke="#F25F5C"/><path d="M20.5 29 A5 5 0 0 1 15.5 34 A5 5 0 0 1 10.5 29 A5 5 0 0 1 15.5 24 A5 5 0 0 1 20.5 29 Z" fill="none" stroke="#fff"/><path d="M28 25 H36" fill="none" stroke="#fff"/><path d="M28 33 H36" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 24], amp: 3, cycles: 3, tone: "none", sfx: "touch", style: "rattle", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
