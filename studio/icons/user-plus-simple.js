// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-plus-simple",
  label: "User plus simple",
  group: "Users",
  story: "Head turns, plus spins in",
  color: "#12B5CB",
  accent: "#5B7CFF",
  body: "creature",
  size: 0.8,
  simple: "user-plus",
  line: `<g data-part="body"><path class="s n" d="M26 42 L4.5 42 L4.56 40.59 L4.74 39.25 L5.05 37.98 L5.62 36.4 L6.18 35.3 L6.84 34.28 L7.61 33.33 L8.78 32.19 L9.76 31.44 L10.84 30.76 L12 30.17 L13.66 29.52 L15.47 29.02 L16.9 28.76 L19.97 28.51 L22.08 28.55 L24.58 28.84 L26.45 29.25 L28.6 29.99 L28.17 30.27 L26.94 30.66 L25.81 31.27 L24.9 32.12 L23.81 33.66 L23.24 35.44 L23.2 36.69 L23.28 37.93 L23.66 39.12 L24.72 40.69 L25.12 41.16 L25.62 41.56 Z"/><path d="M4.5 42 L4.61 40.12 L4.94 38.36 L5.48 36.74 L5.82 35.98 L6.32 35.07 L7.26 33.73 L7.81 33.12 L8.54 32.4 L9.18 31.87 L10.04 31.25 L10.76 30.8 L11.73 30.3 L12.75 29.85 L13.61 29.54 L15.66 28.98 L17.87 28.63 L20.23 28.5 L22.62 28.59 L24.86 28.89 L26.95 29.4 L27.83 29.69 L28.87 30.11"/></g><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="body"><path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/></g><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="body"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/></g><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {body: null, head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", delay: 150, verb: "spin", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add"}],
};
