// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-key-simple",
  label: "User key simple",
  group: "User roles",
  story: "Head turns, key turns",
  color: "#12B5CB",
  accent: "#FF8F4A",
  body: "creature",
  size: 0.8,
  simple: "user-key",
  line: `<path class="s n" d="M22 42 L4.5 42 L4.56 40.59 L4.74 39.25 L5.05 37.98 L5.46 36.78 L6.18 35.3 L6.84 34.28 L7.61 33.33 L8.47 32.47 L9.76 31.44 L10.84 30.76 L12 30.17 L13.66 29.52 L15 29.13 L16.9 28.76 L18.4 28.58 L21.56 28.52 L23.61 28.69 L25.53 29.02 L27.34 29.52 L29 30.17 L28.77 30.54 L27.41 31.18 L26.1 32.08 L25.25 32.81 L24.45 33.65 L23.42 35.12 L22.7 36.81 L22.35 38.03 L22.03 39.96 L22.07 41.28 Z"/><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><g data-part="mark"><path class="s ac" d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z"/><path class="liq" d="M35.6 37.4 L43.8 29.2 M40 33 L43.6 36.6"/></g><path d="M4.5 42 L4.61 40.12 L4.94 38.36 L5.48 36.74 L5.82 35.98 L6.32 35.07 L7.26 33.73 L7.81 33.12 L8.54 32.4 L9.18 31.87 L10.04 31.25 L10.76 30.8 L11.73 30.3 L12.75 29.85 L13.83 29.47 L15.9 28.93 L18.13 28.61 L20.5 28.5 L22.87 28.61 L25.1 28.93 L27.17 29.47 L28.25 29.85 L29.27 30.3"/>`,
  glyph: `<path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap b" d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z"/><path class="gap i" d="M35.6 37.4 L43.8 29.2"/><path class="gap i" d="M40 33 L43.6 36.6"/><g data-part="mark"><path class="i" d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z"/><path class="i" d="M35.6 37.4 L43.8 29.2"/><path class="i" d="M40 33 L43.6 36.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35.6 37.4 L43.8 29.2" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M40 33 L43.6 36.6" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.8 40.4 A4.2 4.2 0 0 1 32.6 44.6 A4.2 4.2 0 0 1 28.4 40.4 A4.2 4.2 0 0 1 32.6 36.2 A4.2 4.2 0 0 1 36.8 40.4 Z" fill="none" stroke="#FF8F4A"/><path d="M35.6 37.4 L43.8 29.2" fill="none" stroke="#FF8F4A"/><path d="M40 33 L43.6 36.6" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 24, cycles: 1, tone: "none", sfx: "turn", delay: 150}],
};
