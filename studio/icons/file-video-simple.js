// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-video-simple",
  label: "File video simple",
  group: "File actions",
  story: "Page lifts, play pops",
  color: "#4D8BF5",
  body: "paper",
  size: 0.9,
  simple: "file-video",
  line: `<g data-part="page"><path class="s n" d="M36 24 L36 15.5 L25 4.5 L11 4.5 L9.55 4.72 L8.22 5.34 L7.13 6.33 L6.38 7.59 L6.1 8.52 L6 9.5 L6.02 36.99 L6.22 37.95 L6.59 38.86 L7.13 39.67 L7.83 40.37 L9.09 41.12 L10.51 41.48 L21 41.5 L21.1 36.77 L21.02 35.63 L21.03 33.31 L21.12 32.13 L21.3 30.94 L21.66 29.8 L22.2 28.73 L22.9 27.76 L23.67 26.84 L24.57 26.06 L26.64 24.9 L27.76 24.54 L28.88 24.28 L30.04 24.2 L35.09 24.26 Z"/><path d="M36 24 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.64 5.09 L7.83 5.63 L7.13 6.33 L6.59 7.14 L6.29 7.82 L6.1 8.52 L6 9.5 L6 36.5 L6.1 37.48 L6.38 38.41 L6.71 39.07 L6.98 39.48 L7.3 39.86 L7.83 40.37 L8.22 40.66 L8.86 41.02 L9.32 41.21 L10.02 41.4 L11 41.5 L21 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="s ac" d="M29.9 30.6 H36.3 A2.5 2.5 0 0 1 38.8 33.1 V39.9 A2.5 2.5 0 0 1 36.3 42.4 H29.9 A2.5 2.5 0 0 1 27.4 39.9 V33.1 A2.5 2.5 0 0 1 29.9 30.6 Z"/><path d="M38.8 35.4 L45.2 31.6 V41.4 L38.8 37.6"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap b" d="M29.9 30.6 H36.3 A2.5 2.5 0 0 1 38.8 33.1 V39.9 A2.5 2.5 0 0 1 36.3 42.4 H29.9 A2.5 2.5 0 0 1 27.4 39.9 V33.1 A2.5 2.5 0 0 1 29.9 30.6 Z"/><path class="gap i" d="M38.8 35.4 L45.2 31.6 V41.4 L38.8 37.6"/><g data-part="mark"><path class="i" d="M29.9 30.6 H36.3 A2.5 2.5 0 0 1 38.8 33.1 V39.9 A2.5 2.5 0 0 1 36.3 42.4 H29.9 A2.5 2.5 0 0 1 27.4 39.9 V33.1 A2.5 2.5 0 0 1 29.9 30.6 Z"/><path class="i" d="M38.8 35.4 L45.2 31.6 V41.4 L38.8 37.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M29.9 30.6 H36.3 A2.5 2.5 0 0 1 38.8 33.1 V39.9 A2.5 2.5 0 0 1 36.3 42.4 H29.9 A2.5 2.5 0 0 1 27.4 39.9 V33.1 A2.5 2.5 0 0 1 29.9 30.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 35.4 L45.2 31.6 V41.4 L38.8 37.6" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.9 30.6 H36.3 A2.5 2.5 0 0 1 38.8 33.1 V39.9 A2.5 2.5 0 0 1 36.3 42.4 H29.9 A2.5 2.5 0 0 1 27.4 39.9 V33.1 A2.5 2.5 0 0 1 29.9 30.6 Z" fill="none" stroke="#4D8BF5"/><path d="M38.8 35.4 L45.2 31.6 V41.4 L38.8 37.6" fill="none" stroke="#4D8BF5"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {verb: "pop", part: "mark", scale: 1.2, sfx: "shutter", delay: 150}],
};
