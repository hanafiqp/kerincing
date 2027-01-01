// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-flag-simple",
  label: "User flag simple",
  group: "User roles",
  story: "Head turns, flag waves",
  color: "#12B5CB",
  accent: "#FF5263",
  body: "creature",
  size: 0.8,
  simple: "user-flag",
  line: `<path class="s n" d="M24 42 L4.5 42 L4.61 40.14 L4.83 38.82 L5.17 37.57 L5.62 36.4 L6.39 34.95 L7.09 33.95 L7.89 33.03 L8.78 32.19 L10.11 31.2 L11.21 30.56 L12.81 29.83 L14.1 29.38 L15.47 29.02 L16.9 28.76 L18.4 28.58 L19.97 28.51 L22.08 28.55 L23.61 28.69 L24.06 29.59 L24.02 31.89 L24.1 32.97 L24 34.96 L24.02 35.93 L24.1 36.41 L24 36.89 L24.02 38.35 L24.09 38.83 L24.06 41.42 Z"/><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path d="M4.5 42 L4.59 40.35 L4.84 38.79 L5.25 37.33 L5.91 35.79 L6.65 34.55 L7.53 33.42 L8.54 32.4 L9.86 31.37 L11.14 30.59 L12.75 29.85 L14.5 29.27 L16.14 28.89 L18.13 28.61 L19.96 28.51 L21.84 28.53 L23.88 28.73"/><g data-part="mark"><path class="liq" d="M30.4 28.2 V45 M30.4 29.4 H43.8 L40.6 34.2 L43.8 39 H30.4"/></g>`,
  glyph: `<path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap i" d="M30.4 28.2 V45"/><path class="gap i" d="M30.4 29.4 H43.8 L40.6 34.2 L43.8 39 H30.4"/><g data-part="mark"><path class="i" d="M30.4 28.2 V45"/><path class="i" d="M30.4 29.4 H43.8 L40.6 34.2 L43.8 39 H30.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M30.4 28.2 V45" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.4 29.4 H43.8 L40.6 34.2 L43.8 39 H30.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.4 28.2 V45" fill="none" stroke="#FF5263"/><path d="M30.4 29.4 H43.8 L40.6 34.2 L43.8 39 H30.4" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 9, cycles: 3, tone: "none", sfx: "flap", delay: 150}],
};
