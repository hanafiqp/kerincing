// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "book-off-simple",
  label: "Book off simple",
  group: "Reading & notes",
  story: "Cover lifts, line strikes it out",
  color: "#7C5CFF",
  accent: "#FF5263",
  body: "paper",
  size: 1.1,
  simple: "book-off",
  line: `<g data-part="cover"><path class="s" d="M14.75 5.5 L36 5.5 L36.74 5.59 L37.21 5.75 L37.64 5.99 L38.03 6.29 L38.51 6.86 L38.75 7.29 L38.91 7.76 L39 8.5 L39 29.75"/><path d="M9 37 L9 18.25 M22.25 31.5 L14.25 31.51 L13.28 31.64 L12.34 31.94 L11.68 32.28 L11.07 32.7 L10.36 33.38 L9.91 33.97 L9.44 34.84 L9.2 35.54 L9.05 36.26 L9 37 M9 37 L9.09 37.98 L9.35 38.93 L9.66 39.61 L10.2 40.43 L10.7 40.98 L11.47 41.59 L12.34 42.06 L13.28 42.36 L13.76 42.45 L14.5 42.5 L33.25 42.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="cover"><path class="b" d="M9 37 V11 A5.5 5.5 0 0 1 14.5 5.5 H36 A3 3 0 0 1 39 8.5 V31.5 H14.5 A5.5 5.5 0 0 0 9 37"/><path class="i" d="M9 37 A5.5 5.5 0 0 0 14.5 42.5 H39 V31.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cover"><path d="M9 37 V11 A5.5 5.5 0 0 1 14.5 5.5 H36 A3 3 0 0 1 39 8.5 V31.5 H14.5 A5.5 5.5 0 0 0 9 37" fill="#7C5CFF" stroke="#7C5CFF"/><path d="M9 37 A5.5 5.5 0 0 0 14.5 42.5 H39 V31.5" fill="none" stroke="#7C5CFF"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {cover: null, mark: null},
  motion: [{verb: "open", part: "cover", hinge: [9, 24], mode: "fold", axis: "x", fold: 0.86, hold: 60, material: "paper"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
