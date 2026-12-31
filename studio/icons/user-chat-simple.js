// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-chat-simple",
  label: "User chat simple",
  group: "User roles",
  story: "Head turns, bubble pops",
  color: "#12B5CB",
  accent: "#9B6BFF",
  body: "creature",
  size: 0.8,
  simple: "user-chat",
  line: `<path class="s n" d="M22 42 L4.5 42 L4.56 40.59 L4.74 39.25 L5.05 37.98 L5.46 36.78 L5.98 35.66 L6.61 34.61 L7.34 33.64 L8.17 32.75 L9.1 31.93 L10.47 30.98 L11.6 30.36 L12.81 29.83 L14.1 29.38 L15.47 29.02 L16.9 28.76 L18.4 28.58 L19.97 28.51 L21.82 28.53 L22.01 29.3 L22.05 30.56 L22.01 33.34 L22.08 34.9 L22.01 35.4 L22.1 37.38 L22.02 37.88 L22.1 38.86 L22.05 40.39 L22.11 41.43 Z"/><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><g data-part="mark"><path class="s ac" d="M28.4 29.4 H44.6 V41 H37 L32.4 45 V41 H28.4 Z"/></g><path d="M4.5 42 L4.56 40.58 L4.79 39.01 L5.18 37.53 L5.73 36.16 L6.32 35.07 L7.14 33.89 L8.09 32.82 L9.18 31.87 L10.4 31.02 L11.73 30.3 L13.17 29.69 L14.73 29.2 L16.38 28.84 L18.13 28.61 L19.96 28.51 L21.84 28.53"/>`,
  glyph: `<path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap b" d="M28.4 29.4 H44.6 V41 H37 L32.4 45 V41 H28.4 Z"/><g data-part="mark"><path class="i" d="M28.4 29.4 H44.6 V41 H37 L32.4 45 V41 H28.4 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M28.4 29.4 H44.6 V41 H37 L32.4 45 V41 H28.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M28.4 29.4 H44.6 V41 H37 L32.4 45 V41 H28.4 Z" fill="none" stroke="#9B6BFF"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "pop", delay: 150}],
};
