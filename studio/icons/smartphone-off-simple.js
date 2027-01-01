// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "smartphone-off-simple",
  label: "Smartphone off simple",
  group: "Basic devices",
  story: "Phone buzzes, line strikes it out",
  color: "#0EA5E9",
  accent: "#FF5263",
  body: "plastic",
  size: 0.5,
  simple: "smartphone-off",
  line: `<g data-part="base"><path class="s" d="M33.28 42.52 L32.64 42.89 L31.95 43.17 L31.23 43.37 L30.5 43.48 L17.75 43.49 L16.77 43.37 L16.05 43.17 L15.59 42.99 L14.72 42.52 L14.12 42.08 L13.76 41.74 L13.12 40.99 L12.61 40.14 L12.33 39.45 L12.18 38.97 L12.02 38 L12 21.25"/><path class="s" d="M14.72 5.48 L15.36 5.11 L16.05 4.83 L16.77 4.63 L17.5 4.52 L30.25 4.51 L31.23 4.63 L31.95 4.83 L32.41 5.01 L33.28 5.48 L33.88 5.92 L34.24 6.26 L34.88 7.01 L35.15 7.43 L35.49 8.09 L35.82 9.03 L35.98 10 L36 26.75"/><path d="M21.5 36h5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M18 4.5 H30 A6 6 0 0 1 36 10.5 V37.5 A6 6 0 0 1 30 43.5 H18 A6 6 0 0 1 12 37.5 V10.5 A6 6 0 0 1 18 4.5 Z"/><path class="ko i" d="M21.5 36h5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M18 4.5 H30 A6 6 0 0 1 36 10.5 V37.5 A6 6 0 0 1 30 43.5 H18 A6 6 0 0 1 12 37.5 V10.5 A6 6 0 0 1 18 4.5 Z" fill="#0EA5E9" stroke="#0EA5E9"/><path d="M21.5 36h5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 24], amp: 5, cycles: 3, tone: "none", sfx: "vibrate", style: "rattle", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
