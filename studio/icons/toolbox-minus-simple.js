// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "toolbox-minus-simple",
  label: "Toolbox minus simple",
  group: "Tool actions",
  story: "Tools rattle, minus slides",
  color: "#F2453D",
  accent: "#5B7CFF",
  body: "metal",
  size: 1,
  simple: "toolbox-minus",
  line: `<g data-part="base"><path class="s n" d="M37.72 29.98 L37.72 24.04 L4.28 24.04 L4.28 31.96 L4.39 32.94 L4.72 33.87 L5.24 34.7 L5.57 35.07 L5.94 35.4 L6.77 35.92 L7.7 36.25 L8.68 36.36 L22.97 36.36 L23.45 34.53 L23.81 33.67 L24.33 32.87 L24.89 32.14 L25.59 31.51 L27.23 30.57 L29.06 30.12 L37.24 30.14 Z"/><path class="s" d="M4.28 24.04 V18.76 A4.4 4.4 0 0 1 8.68 14.36 H33.32 A4.4 4.4 0 0 1 37.72 18.76 V24.04 Z"/><path d="M13.96 14.36 V9.96 A3.52 3.52 0 0 1 17.48 6.44 H24.52 A3.52 3.52 0 0 1 28.04 9.96 V14.36"/><path d="M13.52 21.4 V27.56"/><path d="M28.48 21.4 V27.56"/><path d="M37.72 29.98 L37.72 24.04 L4.28 24.04 L4.28 31.96 L4.34 32.7 L4.53 33.41 L4.95 34.3 L5.57 35.07 L6.34 35.69 L7.23 36.11 L7.94 36.3 L8.43 36.35 L22.87 36.36"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.28 24.04 V31.96 A4.4 4.4 0 0 0 8.68 36.36 H33.32 A4.4 4.4 0 0 0 37.72 31.96 V24.04 Z"/><path class="gap b" d="M4.28 24.04 V18.76 A4.4 4.4 0 0 1 8.68 14.36 H33.32 A4.4 4.4 0 0 1 37.72 18.76 V24.04 Z"/><path class="b" d="M4.28 24.04 V18.76 A4.4 4.4 0 0 1 8.68 14.36 H33.32 A4.4 4.4 0 0 1 37.72 18.76 V24.04 Z"/><path class="i" d="M13.96 14.36 V9.96 A3.52 3.52 0 0 1 17.48 6.44 H24.52 A3.52 3.52 0 0 1 28.04 9.96 V14.36"/><path class="ko i" d="M13.52 21.4 L13.52 27.56"/><path class="ko i" d="M28.48 21.4 L28.48 27.56"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 24.04 V31.96 A4.4 4.4 0 0 0 8.68 36.36 H33.32 A4.4 4.4 0 0 0 37.72 31.96 V24.04 Z" fill="#F2453D" stroke="#F2453D"/><path d="M4.28 24.04 V18.76 A4.4 4.4 0 0 1 8.68 14.36 H33.32 A4.4 4.4 0 0 1 37.72 18.76 V24.04 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M4.28 24.04 V18.76 A4.4 4.4 0 0 1 8.68 14.36 H33.32 A4.4 4.4 0 0 1 37.72 18.76 V24.04 Z" fill="#F2453D" stroke="#F2453D"/><path d="M13.96 14.36 V9.96 A3.52 3.52 0 0 1 17.48 6.44 H24.52 A3.52 3.52 0 0 1 28.04 9.96 V14.36" fill="none" stroke="#F2453D"/><path d="M13.52 21.4 L13.52 27.56" fill="none" stroke="#fff"/><path d="M28.48 21.4 L28.48 27.56" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "rattle", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
