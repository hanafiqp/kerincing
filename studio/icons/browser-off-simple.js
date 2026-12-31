// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "browser-off-simple",
  label: "Browser off simple",
  group: "Browser & web",
  story: "Window clicks, line strikes it out",
  color: "#FF6FA5",
  accent: "#FFC83D",
  body: "ui",
  size: 1.3,
  simple: "browser-off",
  line: `<g data-part="window"><path class="s" d="M15.25 6 L34.5 6.02 L35.47 6.18 L36.41 6.51 L37.28 6.98 L37.88 7.42 L38.24 7.76 L38.88 8.51 L39.15 8.93 L39.49 9.59 L39.82 10.53 L39.98 11.5 L40 30.75"/><path class="s" d="M28.75 38 L9.5 37.98 L8.53 37.82 L7.59 37.49 L6.72 37.02 L6.12 36.58 L5.76 36.24 L5.42 35.88 L4.98 35.28 L4.51 34.41 L4.18 33.47 L4.02 32.5 L4 13.25"/><path d="M4 15.5 L6.25 15.5 M24.75 15.5 L40 15.5"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="window"><path class="b" d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z"/><path class="ko i" d="M4 15.5 H40"/><circle class="ko pt" cx="10.5" cy="10.9" r="1.9"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="window"><path d="M10 6 H34 A6 6 0 0 1 40 12 V32 A6 6 0 0 1 34 38 H10 A6 6 0 0 1 4 32 V12 A6 6 0 0 1 10 6 Z" fill="#FF6FA5" stroke="#FF6FA5"/><path d="M4 15.5 H40" fill="none" stroke="#fff"/><circle cx="10.5" cy="10.9" r="1.9" fill="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {window: null, mark: null},
  motion: [{verb: "press", part: "window", depth: 1.6, sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
