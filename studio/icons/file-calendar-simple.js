// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-calendar-simple",
  label: "File calendar simple",
  group: "File types & states",
  story: "Page lifts, page flips",
  color: "#4D8BF5",
  accent: "#FF5263",
  body: "paper",
  size: 0.9,
  simple: "file-calendar",
  line: `<g data-part="page"><path class="s n" d="M36 22 L36 15.5 L25 4.5 L10.51 4.52 L9.09 4.88 L7.83 5.63 L7.13 6.33 L6.59 7.14 L6.22 8.05 L6.02 9.01 L6.02 36.99 L6.38 38.41 L6.84 39.28 L7.46 40.04 L8.22 40.66 L9.09 41.12 L10.51 41.48 L22 41.5 L22.18 40.23 L22.11 39.09 L22.16 32.45 L22.69 30.26 L23.72 28.24 L25.21 26.53 L26.85 25.01 L27.47 24 L29.21 22.42 L30.27 21.91 L31.39 21.57 L32.56 21.42 L33.75 21.56 L34.91 21.89 Z"/><path d="M36 22.25 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.64 5.09 L8.02 5.48 L7.64 5.8 L6.98 6.52 L6.59 7.14 L6.29 7.82 L6.1 8.52 L6 9.5 L6 36.5 L6.1 37.48 L6.38 38.41 L6.71 39.07 L6.98 39.48 L7.3 39.86 L7.83 40.37 L8.22 40.66 L8.86 41.02 L9.32 41.21 L10.02 41.4 L11 41.5 L22 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="s ac" d="M31.5 30.4 H41.5 A3 3 0 0 1 44.5 33.4 V41.4 A3 3 0 0 1 41.5 44.4 H31.5 A3 3 0 0 1 28.5 41.4 V33.4 A3 3 0 0 1 31.5 30.4 Z"/><path class="liq" d="M28.5 36.4 H44.5 M32.6 27.8 V30.4 M40.4 27.8 V30.4"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap b" d="M31.5 30.4 H41.5 A3 3 0 0 1 44.5 33.4 V41.4 A3 3 0 0 1 41.5 44.4 H31.5 A3 3 0 0 1 28.5 41.4 V33.4 A3 3 0 0 1 31.5 30.4 Z"/><path class="gap i" d="M28.5 36.4 H44.5"/><path class="gap i" d="M32.6 27.8 V30.4"/><path class="gap i" d="M40.4 27.8 V30.4"/><g data-part="mark"><path class="i" d="M31.5 30.4 H41.5 A3 3 0 0 1 44.5 33.4 V41.4 A3 3 0 0 1 41.5 44.4 H31.5 A3 3 0 0 1 28.5 41.4 V33.4 A3 3 0 0 1 31.5 30.4 Z"/><path class="i" d="M28.5 36.4 H44.5"/><path class="i" d="M32.6 27.8 V30.4"/><path class="i" d="M40.4 27.8 V30.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M31.5 30.4 H41.5 A3 3 0 0 1 44.5 33.4 V41.4 A3 3 0 0 1 41.5 44.4 H31.5 A3 3 0 0 1 28.5 41.4 V33.4 A3 3 0 0 1 31.5 30.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M28.5 36.4 H44.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M32.6 27.8 V30.4" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M40.4 27.8 V30.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 30.4 H41.5 A3 3 0 0 1 44.5 33.4 V41.4 A3 3 0 0 1 41.5 44.4 H31.5 A3 3 0 0 1 28.5 41.4 V33.4 A3 3 0 0 1 31.5 30.4 Z" fill="none" stroke="#FF5263"/><path d="M28.5 36.4 H44.5" fill="none" stroke="#FF5263"/><path d="M32.6 27.8 V30.4" fill="none" stroke="#FF5263"/><path d="M40.4 27.8 V30.4" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", verb: "slide", by: [0, -2.0999999999999996], hold: 70, sfx: "card", delay: 150}],
};
