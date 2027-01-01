// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "server-off-simple",
  label: "Server off simple",
  group: "Cloud & servers",
  story: "Pops",
  color: "#7A6BFF",
  accent: "#FF5263",
  body: "metal",
  size: 1.8,
  simple: "server-off",
  line: `<path class="s" d="M32.75 42 L9.75 41.99 L9.02 41.9 L8.09 41.62 L7.22 41.16 L6.46 40.54 L5.84 39.78 L5.48 39.14 L5.15 38.21 L5.01 37.25 L5.02 31.01 L5.15 30.29 L5.38 29.59 L5.59 29.14 L5.98 28.52 L6.46 27.96 L7.22 27.34 L8.09 26.88 L9.02 26.6 L10 26.5 L17.25 26.5"/><path class="s" d="M15.25 6 L38.25 6.01 L39.21 6.15 L40.14 6.48 L40.78 6.84 L41.54 7.46 L42.16 8.22 L42.62 9.09 L42.9 10.02 L42.99 10.75 L42.98 16.99 L42.85 17.71 L42.62 18.41 L42.29 19.07 L42.02 19.48 L41.54 20.04 L40.78 20.66 L39.91 21.12 L38.98 21.4 L38 21.5 L30.75 21.5"/><path d="M12.25 21.5 L9.75 21.49 L8.79 21.35 L8.32 21.21 L7.64 20.91 L7.02 20.52 L6.46 20.04 L5.98 19.48 L5.59 18.86 L5.38 18.41 L5.15 17.71 L5.01 16.75 L5 14.25"/><g data-part="led1"><circle class="pt" cx="34" cy="13.7" r="2.7"/></g><path d="M35.75 26.5 L38.25 26.51 L39.21 26.65 L39.68 26.79 L40.36 27.09 L40.98 27.48 L41.54 27.96 L42.02 28.52 L42.41 29.14 L42.62 29.59 L42.85 30.29 L42.99 31.25 L43 33.75"/><circle class="pt" cx="13.5" cy="34.3" r="2.7"/><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="b" d="M10 26.5 H38 A5 5 0 0 1 43 31.5 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V31.5 A5 5 0 0 1 10 26.5 Z"/><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V16.5 A5 5 0 0 1 38 21.5 H10 A5 5 0 0 1 5 16.5 V11 A5 5 0 0 1 10 6 Z"/><g data-part="led1"><circle class="ko pt" cx="34" cy="13.7" r="2.7"/></g><circle class="ko pt" cx="13.5" cy="34.3" r="2.7"/><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10 26.5 H38 A5 5 0 0 1 43 31.5 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V31.5 A5 5 0 0 1 10 26.5 Z" fill="#7A6BFF" stroke="#7A6BFF"/><path d="M10 6 H38 A5 5 0 0 1 43 11 V16.5 A5 5 0 0 1 38 21.5 H10 A5 5 0 0 1 5 16.5 V11 A5 5 0 0 1 10 6 Z" fill="#7A6BFF" stroke="#7A6BFF"/><g data-part="led1"><circle cx="34" cy="13.7" r="2.7" fill="#fff"/></g><circle cx="13.5" cy="34.3" r="2.7" fill="#fff"/><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {led1: null, mark: null},
  motion: [{verb: "pop", part: "led1", scale: 1.45, delay: 0, sfx: "none"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
