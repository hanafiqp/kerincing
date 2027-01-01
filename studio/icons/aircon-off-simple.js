// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "aircon-off-simple",
  label: "Air conditioner off simple",
  group: "Room & key actions",
  story: "Cool air blows, line strikes it out",
  color: "#2FB4D6",
  accent: "#FF5263",
  body: "plastic",
  size: 1.4,
  simple: "aircon-off",
  line: `<g data-part="base"><path class="s" d="M16.25 7 L38.75 7.01 L39.71 7.15 L40.64 7.48 L41.28 7.84 L42.04 8.46 L42.66 9.22 L43.02 9.86 L43.35 10.79 L43.48 11.51 L43.49 20.75 L43.4 21.48 L43.12 22.41 L42.66 23.28 L42.04 24.04 L41.28 24.66 L40.64 25.02 L40.18 25.21 L39.48 25.4 L38.75 25.49 L34.75 25.5"/><path d="M16.25 25.5 L9.5 25.5 L8.77 25.45 L7.82 25.21 L7.14 24.91 L6.52 24.52 L5.96 24.04 L5.34 23.28 L4.98 22.64 L4.72 21.95 L4.55 21.23 L4.5 20.5 L4.5 13.75"/><path d="M26.75 17.5 L35 17.5"/><path d="M13 33 L12.89 34.11 L12.59 35.04 L12.16 35.84 L10.84 37.82 L10.41 38.7 L10.11 39.74 L10 41 M24 33.25 L24 41"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.5 7 H38.5 A5 5 0 0 1 43.5 12 V20.5 A5 5 0 0 1 38.5 25.5 H9.5 A5 5 0 0 1 4.5 20.5 V12 A5 5 0 0 1 9.5 7 Z"/><path class="i" d="M13 33 C13 36.5 10 37 10 41"/><path class="i" d="M24 33 V41"/><path class="i" d="M35 33 C35 36.5 38 37 38 41"/><path class="ko i" d="M13 17.5 H35"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.5 7 H38.5 A5 5 0 0 1 43.5 12 V20.5 A5 5 0 0 1 38.5 25.5 H9.5 A5 5 0 0 1 4.5 20.5 V12 A5 5 0 0 1 9.5 7 Z" fill="#2FB4D6" stroke="#2FB4D6"/><path d="M13 33 C13 36.5 10 37 10 41" fill="none" stroke="#2FB4D6"/><path d="M24 33 V41" fill="none" stroke="#2FB4D6"/><path d="M35 33 C35 36.5 38 37 38 41" fill="none" stroke="#2FB4D6"/><path d="M13 17.5 H35" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 1.6], hold: 50, sfx: "wind", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
