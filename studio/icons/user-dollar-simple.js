// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-dollar-simple",
  label: "User dollar simple",
  group: "User roles",
  story: "Head turns, dollar chimes",
  color: "#12B5CB",
  accent: "#2FC274",
  body: "creature",
  size: 0.8,
  simple: "user-dollar",
  line: `<path class="s n" d="M25 42 L4.5 42 L4.56 40.59 L4.83 38.82 L5.17 37.57 L5.8 36.02 L6.39 34.95 L7.09 33.95 L7.89 33.03 L8.78 32.19 L9.76 31.44 L10.84 30.76 L12 30.17 L13.66 29.52 L15.47 29.02 L16.9 28.76 L19.97 28.51 L23.11 28.63 L24.58 28.84 L26.45 29.25 L26.36 29.84 L25.99 30.83 L25.69 32.37 L25.64 33.4 L25.83 35.37 L26.25 36.74 L26.46 37.17 L25.61 39.11 L25.38 40.18 L25.35 41.27 Z"/><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path d="M4.5 42 L4.59 40.35 L4.89 38.58 L5.4 36.93 L6.11 35.43 L7.01 34.05 L8.09 32.82 L9.35 31.74 L10.76 30.8 L11.53 30.39 L12.54 29.94 L14.27 29.33 L16.14 28.89 L18.13 28.61 L20.23 28.5 L22.62 28.59 L24.62 28.84 L26.5 29.27"/><g data-part="mark"><path class="liq" d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41 M36.5 27.8 V30 M36.5 43.4 V45.6"/></g>`,
  glyph: `<path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap i" d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41"/><path class="gap i" d="M36.5 27.8 V30"/><path class="gap i" d="M36.5 43.4 V45.6"/><g data-part="mark"><path class="i" d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41"/><path class="i" d="M36.5 27.8 V30"/><path class="i" d="M36.5 43.4 V45.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M36.5 27.8 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M36.5 43.4 V45.6" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M41 32.2 C40 30.8 38.4 30.2 36.5 30.2 C33.9 30.2 32 31.4 32 33.4 C32 37.8 41.2 35.6 41.2 39.9 C41.2 42 39.2 43.2 36.5 43.2 C34.4 43.2 32.7 42.5 31.7 41" fill="none" stroke="#2FC274"/><path d="M36.5 27.8 V30" fill="none" stroke="#2FC274"/><path d="M36.5 43.4 V45.6" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", verb: "pop", scale: 1.3, sfx: "coin", delay: 150}],
};
