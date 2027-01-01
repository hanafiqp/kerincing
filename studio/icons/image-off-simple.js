// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "image-off-simple",
  label: "Image off simple",
  group: "Interface",
  story: "Sun hops, line strikes it out",
  color: "#3F9BFF",
  accent: "#FF5263",
  body: "paper",
  size: 0.9,
  simple: "image-off",
  line: `<path class="s" d="M16.25 7 L37.5 7.02 L38.47 7.18 L39.41 7.51 L40.28 7.98 L40.88 8.42 L41.24 8.76 L41.88 9.51 L42.15 9.93 L42.49 10.59 L42.82 11.53 L42.98 12.5 L43 33.75"/><path class="s" d="M31.75 41 L10.5 40.98 L9.53 40.82 L8.59 40.49 L7.72 40.02 L7.12 39.58 L6.76 39.24 L6.42 38.88 L5.98 38.28 L5.51 37.41 L5.18 36.47 L5.02 35.5 L5 14.25"/><path d="M6.5 34.5 L15 25.5 L27 38"/><g data-part="sun"><circle class="pt" cx="33" cy="16.5" r="3.4"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<path class="b" d="M11 7 H37 A6 6 0 0 1 43 13 V35 A6 6 0 0 1 37 41 H11 A6 6 0 0 1 5 35 V13 A6 6 0 0 1 11 7 Z"/><g data-part="sun"><circle class="ko pt" cx="33" cy="16.5" r="3.4"/></g><path class="ko i" d="M6.5 34.5 L15 25.5 L27 38"/><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 7 H37 A6 6 0 0 1 43 13 V35 A6 6 0 0 1 37 41 H11 A6 6 0 0 1 5 35 V13 A6 6 0 0 1 11 7 Z" fill="#3F9BFF" stroke="#3F9BFF"/><g data-part="sun"><circle cx="33" cy="16.5" r="3.4" fill="#fff"/></g><path d="M6.5 34.5 L15 25.5 L27 38" fill="none" stroke="#fff"/><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {sun: null, mark: null},
  motion: [{verb: "slide", part: "sun", by: [14, 0], hold: 100, sfx: "shutter"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
