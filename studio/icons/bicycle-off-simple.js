// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bicycle-off-simple",
  label: "Bicycle off simple",
  group: "Rides",
  story: "Bike rolls off, line strikes it out",
  color: "#E14FA8",
  accent: "#FF5263",
  body: "metal",
  size: 1,
  simple: "bicycle-off",
  line: `<g data-part="base"><path class="s" d="M22.25 31.5 L11.5 31.5 L15.43 24.68"/><path d="M19 31.5 A7.5 7.5 0 0 1 11.5 39 A7.5 7.5 0 0 1 4 31.5 A7.5 7.5 0 0 1 11.5 24 A7.5 7.5 0 0 1 19 31.5 Z"/><path d="M33.63 24.57 L34.8 24.2 L35.76 24.04 L36.75 24 L37.96 24.14 L39.14 24.48 L40.04 24.89 L40.87 25.4 L41.8 26.2 L42.6 27.13 L43.11 27.96 L43.52 28.86 L43.86 30.04 L44 31.25 L43.96 32.24 L43.8 33.2 L43.43 34.37"/><path d="M27.75 18.5 L31.5 18.5 L30.22 20.88 M34.67 25.55 L30.5 12 L35.5 12"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.5 31.5 19 18.5h12.5l-7 13Z"/><path class="i" d="M19 31.5 A7.5 7.5 0 0 1 11.5 39 A7.5 7.5 0 0 1 4 31.5 A7.5 7.5 0 0 1 11.5 24 A7.5 7.5 0 0 1 19 31.5 Z"/><path class="i" d="M44 31.5 A7.5 7.5 0 0 1 36.5 39 A7.5 7.5 0 0 1 29 31.5 A7.5 7.5 0 0 1 36.5 24 A7.5 7.5 0 0 1 44 31.5 Z"/><path class="i" d="M36.5 31.5 30.5 12h5"/><path class="i" d="M19 18.5l-1.5-5.5"/><path class="i" d="M14 13h7"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.5 31.5 19 18.5h12.5l-7 13Z" fill="#E14FA8" stroke="#E14FA8"/><path d="M19 31.5 A7.5 7.5 0 0 1 11.5 39 A7.5 7.5 0 0 1 4 31.5 A7.5 7.5 0 0 1 11.5 24 A7.5 7.5 0 0 1 19 31.5 Z" fill="none" stroke="#E14FA8"/><path d="M44 31.5 A7.5 7.5 0 0 1 36.5 39 A7.5 7.5 0 0 1 29 31.5 A7.5 7.5 0 0 1 36.5 24 A7.5 7.5 0 0 1 44 31.5 Z" fill="none" stroke="#E14FA8"/><path d="M36.5 31.5 30.5 12h5" fill="none" stroke="#E14FA8"/><path d="M19 18.5l-1.5-5.5" fill="none" stroke="#E14FA8"/><path d="M14 13h7" fill="none" stroke="#E14FA8"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [3, 0], hold: 50, sfx: "bike-bell", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
