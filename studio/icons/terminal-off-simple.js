// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "terminal-off-simple",
  label: "Terminal off simple",
  group: "Device actions",
  story: "Cursor blinks, line strikes it out",
  color: "#12B886",
  accent: "#FF5263",
  body: "ui",
  size: 0.9,
  simple: "terminal-off",
  line: `<g data-part="base"><path class="s" d="M16.25 7 L38.75 7.01 L39.71 7.15 L40.64 7.48 L41.28 7.84 L42.04 8.46 L42.66 9.22 L43.12 10.09 L43.4 11.02 L43.49 11.75 L43.5 34.25"/><path class="s" d="M31.75 41 L9.25 40.99 L8.52 40.9 L7.59 40.62 L6.72 40.16 L5.96 39.54 L5.34 38.78 L4.98 38.14 L4.65 37.21 L4.51 36.25 L4.5 13.75"/><path d="M17.22 26.28 L13 30.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.5 7 H38.5 A5 5 0 0 1 43.5 12 V36 A5 5 0 0 1 38.5 41 H9.5 A5 5 0 0 1 4.5 36 V12 A5 5 0 0 1 9.5 7 Z"/><path class="ko i" d="M13 17.5 L19.5 24 L13 30.5"/><path class="ko i" d="M26 31 H34.5"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.5 7 H38.5 A5 5 0 0 1 43.5 12 V36 A5 5 0 0 1 38.5 41 H9.5 A5 5 0 0 1 4.5 36 V12 A5 5 0 0 1 9.5 7 Z" fill="#12B886" stroke="#12B886"/><path d="M13 17.5 L19.5 24 L13 30.5" fill="none" stroke="#fff"/><path d="M26 31 H34.5" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "typing", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
