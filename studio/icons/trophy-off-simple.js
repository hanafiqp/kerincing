// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trophy-off-simple",
  label: "Trophy off simple",
  group: "Money actions",
  story: "Cup is raised, line strikes it out",
  color: "#FFC233",
  accent: "#FF5263",
  body: "metal",
  size: 0.8,
  simple: "trophy-off",
  line: `<g data-part="base"><path class="s n" d="M15 5.5 L34 5.5 L33.95 19 L33.56 20.95 L33.01 22.34 L32.53 23.21 L31.69 22.69 L30.35 21.31 L29.16 20.22 L28.85 19.83 L28.45 19.54 L28.15 19.13 L27.77 18.82 L26.67 17.64 L18.13 9.11 Z"/><path d="M14.75 5.5 L34 5.5 L33.97 18.75 L33.8 19.98 L33.48 21.18 L33.01 22.34 L32.53 23.21 M5.86 14.94 L6.2 15.87 L6.64 16.75 L7.18 17.58 L7.99 18.51 L8.92 19.32 L9.75 19.86 L10.63 20.3 L11.56 20.64 M34 10 L42.5 10 L42.49 12.99 L42.41 13.73 L42.27 14.46 L41.99 15.41 L41.6 16.31 L41.23 16.96 L40.67 17.77 L40.01 18.51 L39.27 19.17 L38.46 19.73 L37.59 20.2 L36.91 20.49 L35.96 20.77 L34.99 20.94 L34 21 M24 33.25 L24 42.5 M14.5 42.5 L33.25 42.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14 5.5 H34 V18 A10 10 0 0 1 14 18 Z"/><path class="i" d="M14 10 H5.5 V12.5 A8.5 8.5 0 0 0 14 21"/><path class="i" d="M34 10 H42.5 V12.5 A8.5 8.5 0 0 1 34 21"/><path class="i" d="M24 28 V42.5"/><path class="i" d="M14.5 42.5 H33.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14 5.5 H34 V18 A10 10 0 0 1 14 18 Z" fill="#FFC233" stroke="#FFC233"/><path d="M14 10 H5.5 V12.5 A8.5 8.5 0 0 0 14 21" fill="none" stroke="#FFC233"/><path d="M34 10 H42.5 V12.5 A8.5 8.5 0 0 1 34 21" fill="none" stroke="#FFC233"/><path d="M24 28 V42.5" fill="none" stroke="#FFC233"/><path d="M14.5 42.5 H33.5" fill="none" stroke="#FFC233"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -3], hold: 50, sfx: "brass", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
