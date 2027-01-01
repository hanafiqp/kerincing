// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-bolt-simple",
  label: "File bolt simple",
  group: "File types & states",
  story: "Page lifts, bolt zaps",
  color: "#4D8BF5",
  accent: "#FFC83D",
  body: "paper",
  size: 0.9,
  simple: "file-bolt",
  line: `<g data-part="page"><path class="s n" d="M36 22 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.64 5.09 L7.46 5.96 L6.84 6.72 L6.38 7.59 L6.1 8.52 L6 9.5 L6 36.5 L6.1 37.48 L6.59 38.86 L7.13 39.67 L8.22 40.66 L9.55 41.28 L11 41.5 L27 41.5 L26.63 40.72 L25.7 39.18 L25.43 38.32 L25.3 36.52 L25.34 35.62 L25.56 34.75 L26.37 33.14 L30.65 28 L33.98 23.85 L34.93 22.99 Z"/><path d="M36 22 L36 15.5 L25 4.5 L11 4.5 L10.27 4.55 L9.55 4.72 L9.09 4.88 L8.64 5.09 L8.02 5.48 L7.46 5.96 L7.13 6.33 L6.84 6.72 L6.48 7.36 L6.29 7.82 L6.1 8.52 L6 9.5 L6 36.5 L6.02 36.99 L6.15 37.71 L6.38 38.41 L6.71 39.07 L7.3 39.86 L7.64 40.2 L8.22 40.66 L8.64 40.91 L9.32 41.21 L10.02 41.4 L10.51 41.48 L27.25 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
