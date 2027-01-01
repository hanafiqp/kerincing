// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "toolbox-check-simple",
  label: "Toolbox check simple",
  group: "Tool actions",
  story: "Tools rattle, check lands",
  color: "#F2453D",
  accent: "#2FC274",
  body: "metal",
  size: 1,
  simple: "toolbox-check",
  line: `<g data-part="base"><path class="s n" d="M37.72 28 L37.72 24.04 L4.28 24.04 L4.28 31.96 L4.39 32.94 L4.53 33.41 L4.72 33.87 L5.24 34.7 L5.94 35.4 L6.77 35.92 L7.7 36.25 L8.19 36.33 L22.97 36.36 L23.36 35.48 L23.57 34.62 L24.55 33.08 L25.1 32.4 L25.78 31.81 L26.58 31.34 L27.47 31.01 L29.24 30.62 L31.13 30.82 L32.1 31.18 L33.05 31.72 L33.91 32.36 L34.34 32.46 L34.81 31.83 L37.03 29.27 Z"/><path class="s" d="M4.28 24.04 V18.76 A4.4 4.4 0 0 1 8.68 14.36 H33.32 A4.4 4.4 0 0 1 37.72 18.76 V24.04 Z"/><path d="M13.96 14.36 V9.96 A3.52 3.52 0 0 1 17.48 6.44 H24.52 A3.52 3.52 0 0 1 28.04 9.96 V14.36"/><path d="M13.52 21.4 V27.56"/><path d="M28.48 21.4 V27.56"/><path d="M37.72 28.25 L37.72 24.04 L4.28 24.04 L4.28 31.96 L4.34 32.7 L4.53 33.41 L4.95 34.3 L5.57 35.07 L6.34 35.69 L7.23 36.11 L7.94 36.3 L8.43 36.35 L23.12 36.36"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.28 24.04 V31.96 A4.4 4.4 0 0 0 8.68 36.36 H33.32 A4.4 4.4 0 0 0 37.72 31.96 V24.04 Z"/><path class="gap b" d="M4.28 24.04 V18.76 A4.4 4.4 0 0 1 8.68 14.36 H33.32 A4.4 4.4 0 0 1 37.72 18.76 V24.04 Z"/><path class="b" d="M4.28 24.04 V18.76 A4.4 4.4 0 0 1 8.68 14.36 H33.32 A4.4 4.4 0 0 1 37.72 18.76 V24.04 Z"/><path class="i" d="M13.96 14.36 V9.96 A3.52 3.52 0 0 1 17.48 6.44 H24.52 A3.52 3.52 0 0 1 28.04 9.96 V14.36"/><path class="ko i" d="M13.52 21.4 L13.52 27.56"/><path class="ko i" d="M28.48 21.4 L28.48 27.56"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.28 24.04 V31.96 A4.4 4.4 0 0 0 8.68 36.36 H33.32 A4.4 4.4 0 0 0 37.72 31.96 V24.04 Z" fill="#F2453D" stroke="#F2453D"/><path d="M4.28 24.04 V18.76 A4.4 4.4 0 0 1 8.68 14.36 H33.32 A4.4 4.4 0 0 1 37.72 18.76 V24.04 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M4.28 24.04 V18.76 A4.4 4.4 0 0 1 8.68 14.36 H33.32 A4.4 4.4 0 0 1 37.72 18.76 V24.04 Z" fill="#F2453D" stroke="#F2453D"/><path d="M13.96 14.36 V9.96 A3.52 3.52 0 0 1 17.48 6.44 H24.52 A3.52 3.52 0 0 1 28.04 9.96 V14.36" fill="none" stroke="#F2453D"/><path d="M13.52 21.4 L13.52 27.56" fill="none" stroke="#fff"/><path d="M28.48 21.4 L28.48 27.56" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "rattle", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
