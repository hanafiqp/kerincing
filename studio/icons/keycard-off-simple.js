// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "keycard-off-simple",
  label: "Room keycard off simple",
  group: "Room & key actions",
  story: "Card taps in, line strikes it out",
  color: "#D6409F",
  accent: "#FF5263",
  body: "plastic",
  size: 0.1,
  simple: "keycard-off",
  line: `<g data-part="base"><path class="s" d="M33.25 42.49 L14.75 42.49 L14.02 42.4 L13.09 42.12 L12.22 41.66 L11.46 41.04 L10.84 40.28 L10.48 39.64 L10.15 38.71 L10.01 37.75 L10 19.25"/><path class="s" d="M14.75 5.51 L33.25 5.51 L34.21 5.65 L35.14 5.98 L35.78 6.34 L36.54 6.96 L37.16 7.72 L37.62 8.59 L37.9 9.52 L37.99 10.25 L38 28.75"/><path d="M23.25 14 L30 14"/><path d="M22.58 31.74 L21.93 31.42 L21.17 30.83 L20.58 30.07 L20.26 29.42"/><path d="M24 33.25 L24 36"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15 5.5 H33 A5 5 0 0 1 38 10.5 V37.5 A5 5 0 0 1 33 42.5 H15 A5 5 0 0 1 10 37.5 V10.5 A5 5 0 0 1 15 5.5 Z"/><path class="ko i" d="M18 14 H30"/><path class="ko i" d="M28 28 A4 4 0 0 1 24 32 A4 4 0 0 1 20 28 A4 4 0 0 1 24 24 A4 4 0 0 1 28 28 Z"/><path class="ko i" d="M24 32 V36"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15 5.5 H33 A5 5 0 0 1 38 10.5 V37.5 A5 5 0 0 1 33 42.5 H15 A5 5 0 0 1 10 37.5 V10.5 A5 5 0 0 1 15 5.5 Z" fill="#D6409F" stroke="#D6409F"/><path d="M18 14 H30" fill="none" stroke="#fff"/><path d="M28 28 A4 4 0 0 1 24 32 A4 4 0 0 1 20 28 A4 4 0 0 1 24 24 A4 4 0 0 1 28 28 Z" fill="none" stroke="#fff"/><path d="M24 32 V36" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "swipe", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
