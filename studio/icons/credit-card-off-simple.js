// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "credit-card-off-simple",
  label: "Credit card off simple",
  group: "Basic shopping",
  story: "Card swipes, line strikes it out",
  color: "#FF6B5B",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.4,
  simple: "credit-card-off",
  line: `<g data-part="base"><path class="s" d="M19.25 10 L37 10.02 L38.22 10.23 L39.16 10.57 L40.24 11.18 L41.18 11.99 L41.82 12.76 L42.43 13.84 L42.77 14.78 L42.98 16 L43 31.5 L42.92 32.49 L42.7 33.46"/><path class="s" d="M28.75 38 L11 37.98 L9.78 37.77 L8.62 37.33 L7.56 36.67 L6.82 36.01 L6.04 35.03 L5.57 34.16 L5.17 32.98 L5.02 32 L5 16.5 L5.08 15.51 L5.3 14.54"/><path d="M5 19.5 L10.25 19.5 M28.75 19.5 L43 19.5 M13 30 L20 30"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M11.5 10 H36.5 A6.5 6.5 0 0 1 43 16.5 V31.5 A6.5 6.5 0 0 1 36.5 38 H11.5 A6.5 6.5 0 0 1 5 31.5 V16.5 A6.5 6.5 0 0 1 11.5 10 Z"/><path class="ko i" d="M5 19.5h38"/><path class="ko i" d="M13 30h7"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M11.5 10 H36.5 A6.5 6.5 0 0 1 43 16.5 V31.5 A6.5 6.5 0 0 1 36.5 38 H11.5 A6.5 6.5 0 0 1 5 31.5 V16.5 A6.5 6.5 0 0 1 11.5 10 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M5 19.5h38" fill="none" stroke="#fff"/><path d="M13 30h7" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [5, 0], hold: 50, material: "zip", part: "base", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
