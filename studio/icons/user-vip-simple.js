// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-vip-simple",
  label: "User VIP simple",
  group: "User roles",
  story: "Head turns, crown is raised",
  color: "#12B5CB",
  accent: "#FFC83D",
  body: "creature",
  size: 0.8,
  simple: "user-vip",
  line: `<path class="s n" d="M22.5 42 L4.5 42 L4.61 40.14 L4.93 38.4 L5.46 36.78 L6.39 34.95 L7.61 33.33 L9.1 31.93 L10.84 30.76 L12.81 29.83 L15 29.13 L17.39 28.69 L19.97 28.51 L22.6 28.58 L22.55 29.2 L22.07 30.21 L21.95 30.77 L21.85 31.32 L21.82 32.46 L21.98 33.05 L21.97 33.59 L22.15 35.2 L22.4 36.73 L22.52 38.24 L22.8 39.72 L22.95 41.27 Z"/><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><g data-part="mark"><path class="s ac" d="M29.6 43.4 L28.2 32 L33 36 L36.5 29.4 L40 36 L44.8 32 L43.4 43.4 Z"/></g><path d="M4.5 42 L4.59 40.35 L4.84 38.79 L5.25 37.33 L5.82 35.98 L6.54 34.72 L7.4 33.58 L8.39 32.54 L9.52 31.61 L10.76 30.8 L12.13 30.11 L13.83 29.47 L15.42 29.03 L17.12 28.73 L18.9 28.55 L20.77 28.5 L22.62 28.59"/>`,
  glyph: `<path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap b" d="M29.6 43.4 L28.2 32 L33 36 L36.5 29.4 L40 36 L44.8 32 L43.4 43.4 Z"/><g data-part="mark"><path class="i" d="M29.6 43.4 L28.2 32 L33 36 L36.5 29.4 L40 36 L44.8 32 L43.4 43.4 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M29.6 43.4 L28.2 32 L33 36 L36.5 29.4 L40 36 L44.8 32 L43.4 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.6 43.4 L28.2 32 L33 36 L36.5 29.4 L40 36 L44.8 32 L43.4 43.4 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", verb: "slide", by: [0, -2.8], hold: 70, sfx: "brass", delay: 150}],
};
