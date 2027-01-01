// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fuel-pump-off-simple",
  label: "Fuel pump off simple",
  group: "Stock & transport actions",
  story: "Pump runs, line strikes it out",
  color: "#2DBE6C",
  accent: "#FF5263",
  body: "metal",
  size: 1.8,
  simple: "fuel-pump-off",
  line: `<g data-part="base"><path d="M9 42.5 L9 18.25 M14.75 5.5 L24.99 5.53 L25.7 5.66 L26.39 5.92 L27.03 6.28 L27.59 6.73 L28.08 7.28 L28.48 7.89 L28.84 8.8 L28.97 9.51 L29 19.75 M29 38.25 L29 42.5 M4.5 42.5 L33.25 42.5"/><path d="M42.93 33.73 L43 33 L43 17.5 L35.5 10"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9 42.5 V10 A4.5 4.5 0 0 1 13.5 5.5 H24.5 A4.5 4.5 0 0 1 29 10 V42.5"/><path class="i" d="M4.5 42.5 H33.5"/><path class="i" d="M29 26 H31.5 A3.5 3.5 0 0 1 35 29.5 V33 A4 4 0 0 0 43 33 V17.5 L35.5 10"/><path class="ko i" d="M9 20 H29"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9 42.5 V10 A4.5 4.5 0 0 1 13.5 5.5 H24.5 A4.5 4.5 0 0 1 29 10 V42.5" fill="#2DBE6C" stroke="#2DBE6C"/><path d="M4.5 42.5 H33.5" fill="none" stroke="#2DBE6C"/><path d="M29 26 H31.5 A3.5 3.5 0 0 1 35 29.5 V33 A4 4 0 0 0 43 33 V17.5 L35.5 10" fill="none" stroke="#2DBE6C"/><path d="M9 20 H29" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "water", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
