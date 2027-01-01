// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bed-off-simple",
  label: "Bed off simple",
  group: "Travel actions",
  story: "Springs give, line strikes it out",
  color: "#D6336C",
  accent: "#FFC83D",
  body: "wood",
  size: 2,
  simple: "bed-off",
  line: `<g data-part="base"><path class="s" d="M32.25 23 L36.75 23 L37.74 23.12 L38.46 23.3 L39.38 23.67 L40.24 24.18 L41.01 24.82 L41.51 25.36 L42.09 26.18 L42.53 27.07 L42.83 28.02 L43 29.25 L43 33.5"/><path class="s n" d="M16.26 25.46 L15.86 26.34 L15.57 26.73 L14.84 27.36 L13.96 27.76 L13 27.9 L12.04 27.76 L11.59 27.59 L10.77 27.07 L10.14 26.34 L9.74 25.46 L9.63 24.98 L9.63 24.02 L9.91 23.09 L10.43 22.27 L10.77 21.93 L11.59 21.41 L12.04 21.24 L12.56 21.56 L16.19 25.21 Z"/><path d="M5 14.25 L5 39 M5 33.5 L24.25 33.5 M43 30 L43 33.75"/><path d="M16.26 25.46 L16.09 25.91 L15.86 26.34 L15.4 26.9 L14.84 27.36 L14.41 27.59 L13.96 27.76 L13.48 27.87 L13 27.9 L12.52 27.87 L12.04 27.76 L11.59 27.59 L11.16 27.36 L10.6 26.9 L10.28 26.54 L10.02 26.13 L9.74 25.46 L9.61 24.74 L9.61 24.26 L9.68 23.78 L9.91 23.09 L10.14 22.66 L10.43 22.27 L10.77 21.93 L11.16 21.64 L11.59 21.41 L12.04 21.24"/><path d="M21 33.5 L21 30.25"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M21 33.5V23h15.5a6.5 6.5 0 0 1 6.5 6.5v4"/><path class="b" d="M16.4 24.5 A3.4 3.4 0 0 1 13 27.9 A3.4 3.4 0 0 1 9.6 24.5 A3.4 3.4 0 0 1 13 21.1 A3.4 3.4 0 0 1 16.4 24.5 Z"/><path class="i" d="M5 11v28"/><path class="i" d="M5 33.5h38"/><path class="i" d="M43 30 L43 39"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M21 33.5V23h15.5a6.5 6.5 0 0 1 6.5 6.5v4" fill="#D6336C" stroke="#D6336C"/><path d="M16.4 24.5 A3.4 3.4 0 0 1 13 27.9 A3.4 3.4 0 0 1 9.6 24.5 A3.4 3.4 0 0 1 13 21.1 A3.4 3.4 0 0 1 16.4 24.5 Z" fill="#D6336C" stroke="#D6336C"/><path d="M5 11v28" fill="none" stroke="#D6336C"/><path d="M5 33.5h38" fill="none" stroke="#D6336C"/><path d="M43 30 L43 39" fill="none" stroke="#D6336C"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 2, sfx: "boing", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
