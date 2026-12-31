// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "file-eye-simple",
  label: "File eye simple",
  group: "File types & states",
  story: "Page lifts, eye blinks",
  color: "#4D8BF5",
  accent: "#FFC83D",
  body: "paper",
  size: 0.9,
  simple: "file-eye",
  line: `<g data-part="page"><path class="s n" d="M36 23.5 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.64 5.09 L7.46 5.96 L6.84 6.72 L6.38 7.59 L6.02 9.01 L6.02 36.99 L6.22 37.95 L6.59 38.86 L7.13 39.67 L7.83 40.37 L9.09 41.12 L10.51 41.48 L23 41.5 L21.52 38.43 L21.32 37.3 L21.3 36.15 L21.47 35.02 L21.82 33.93 L22.35 32.9 L23.51 31.01 L24.14 30.14 L26.19 27.78 L27.75 26.48 L29.41 25.36 L31.21 24.52 L33.1 23.95 L35.02 23.58 Z"/><path d="M36 23.5 L36 15.5 L25 4.5 L10.51 4.52 L9.55 4.72 L8.64 5.09 L8.02 5.48 L7.64 5.8 L6.98 6.52 L6.59 7.14 L6.29 7.82 L6.1 8.52 L6 9.5 L6 36.5 L6.02 36.99 L6.15 37.71 L6.48 38.64 L6.71 39.07 L7.13 39.67 L7.64 40.2 L8.02 40.52 L8.64 40.91 L9.09 41.12 L9.79 41.35 L10.27 41.45 L11 41.5 L23 41.5 M25 4.5 L25 15.5 L36 15.5"/></g><g data-part="mark"><path class="s ac" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><circle class="pt" cx="36.5" cy="36.5" r="2.2"/></g>`,
  glyph: `<g data-part="page"><path class="b" d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z"/><path class="ko i" d="M25 4.5 V15.5 H36"/></g><path class="gap b" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><path class="gap b" d="M38.7 36.5 A2.2 2.2 0 0 1 36.5 38.7 A2.2 2.2 0 0 1 34.3 36.5 A2.2 2.2 0 0 1 36.5 34.3 A2.2 2.2 0 0 1 38.7 36.5 Z"/><g data-part="mark"><path class="i" d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z"/><circle class="pt" cx="36.5" cy="36.5" r="2.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="page"><path d="M25 4.5 H11 A5 5 0 0 0 6 9.5 V36.5 A5 5 0 0 0 11 41.5 H31 A5 5 0 0 0 36 36.5 V15.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M25 4.5 V15.5 H36" fill="none" stroke="#fff"/></g><path d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.7 36.5 A2.2 2.2 0 0 1 36.5 38.7 A2.2 2.2 0 0 1 34.3 36.5 A2.2 2.2 0 0 1 36.5 34.3 A2.2 2.2 0 0 1 38.7 36.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M27.6 36.5 C30 32 33 29.9 36.5 29.9 S43 32 45.4 36.5 C43 41 40 43.1 36.5 43.1 S30 41 27.6 36.5 Z" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="36.5" r="2.2" fill="#FFC83D"/></g></g></svg>`,
  parts: {page: null, mark: null},
  motion: [{verb: "slide", part: "page", by: [0, -2.5], hold: 60, sfx: "rustle"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "view", delay: 150}],
};
