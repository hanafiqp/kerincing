// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fridge-off-simple",
  label: "Fridge off simple",
  group: "Kitchen & dining actions",
  story: "Fridge hums, line strikes it out",
  color: "#3FC1E3",
  accent: "#FF5263",
  body: "metal",
  size: 2.6,
  simple: "fridge-off",
  line: `<g data-part="base"><path class="s" d="M34.21 43.35 L33.73 43.45 L33 43.5 L14.75 43.49 L14.02 43.4 L13.09 43.12 L12.22 42.66 L11.46 42.04 L10.84 41.28 L10.48 40.64 L10.15 39.71 L10.01 38.75 L10 19.25"/><path class="s" d="M13.79 4.65 L14.51 4.52 L15 4.5 L33.25 4.51 L34.21 4.65 L35.14 4.98 L35.78 5.34 L36.54 5.96 L37.16 6.72 L37.62 7.59 L37.9 8.52 L37.99 9.25 L38 28.75"/><path d="M27.75 18.5 L38 18.5 M17.5 26.75 L17.5 32"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15 4.5 H33 A5 5 0 0 1 38 9.5 V38.5 A5 5 0 0 1 33 43.5 H15 A5 5 0 0 1 10 38.5 V9.5 A5 5 0 0 1 15 4.5 Z"/><path class="ko i" d="M10 18.5 H38"/><path class="ko i" d="M17.5 11 V12"/><path class="ko i" d="M17.5 26 V32"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15 4.5 H33 A5 5 0 0 1 38 9.5 V38.5 A5 5 0 0 1 33 43.5 H15 A5 5 0 0 1 10 38.5 V9.5 A5 5 0 0 1 15 4.5 Z" fill="#3FC1E3" stroke="#3FC1E3"/><path d="M10 18.5 H38" fill="none" stroke="#fff"/><path d="M17.5 11 V12" fill="none" stroke="#fff"/><path d="M17.5 26 V32" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "ice", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
