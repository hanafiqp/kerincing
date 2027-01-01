// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-heart-simple",
  label: "User heart simple",
  group: "Users",
  story: "Head turns, heart beats",
  color: "#12B5CB",
  accent: "#FF5C93",
  body: "creature",
  size: 0.8,
  simple: "user-heart",
  line: `<path class="s n" d="M25 42 L4.5 42 L4.56 40.59 L4.74 39.25 L5.05 37.98 L5.62 36.4 L6.18 35.3 L6.84 34.28 L7.61 33.33 L8.78 32.19 L9.76 31.44 L10.84 30.76 L12 30.17 L13.66 29.52 L15.47 29.02 L16.9 28.76 L19.97 28.51 L22.6 28.58 L25.06 28.93 L24.86 29.49 L24.54 29.97 L23.79 31.52 L23.16 33.71 L23.08 34.85 L23.15 36.52 L23.54 38.66 L23.69 39.17 L24.36 40.62 L24.93 41.5 Z"/><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g><path d="M4.5 42 L4.59 40.35 L4.84 38.79 L5.25 37.33 L5.91 35.79 L6.65 34.55 L7.67 33.27 L8.86 32.13 L10.21 31.14 L11.73 30.3 L13.39 29.61 L15.19 29.09 L16.87 28.76 L18.9 28.55 L21.04 28.51 L23.13 28.63 L25.1 28.93"/>`,
  glyph: `<path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
