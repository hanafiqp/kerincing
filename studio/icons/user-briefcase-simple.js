// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-briefcase-simple",
  label: "User briefcase simple",
  group: "User roles",
  story: "Head turns, clasp snaps",
  color: "#12B5CB",
  accent: "#FF8F4A",
  body: "creature",
  size: 0.8,
  simple: "user-briefcase",
  line: `<path class="s n" d="M21.5 42 L4.5 42 L4.56 40.59 L4.83 38.82 L5.17 37.57 L5.62 36.4 L6.18 35.3 L7.09 33.95 L7.89 33.03 L8.78 32.19 L9.76 31.44 L11.21 30.56 L12.81 29.83 L14.1 29.38 L15.47 29.02 L16.9 28.76 L18.92 28.55 L20.5 28.5 L22.08 28.55 L24.1 28.76 L24.58 28.84 L23.23 30.52 L22.35 31.93 L21.92 33.52 L21.63 35.7 L21.7 36.25 L21.62 37.35 L21.62 38.46 L21.69 39 L21.64 41.34 Z"/><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><g data-part="mark"><path class="s ac" d="M30.5 33 H42.5 A2.5 2.5 0 0 1 45 35.5 V41.9 A2.5 2.5 0 0 1 42.5 44.4 H30.5 A2.5 2.5 0 0 1 28 41.9 V35.5 A2.5 2.5 0 0 1 30.5 33 Z"/><path class="liq" d="M32.8 33 V28.8 H40.2 V33"/></g><path d="M4.5 42 L4.59 40.35 L4.84 38.79 L5.25 37.33 L5.91 35.79 L6.65 34.55 L7.67 33.27 L8.7 32.26 L10.04 31.25 L11.34 30.49 L12.96 29.77 L14.73 29.2 L16.38 28.84 L18.38 28.59 L20.23 28.5 L22.36 28.57 L24.38 28.8"/>`,
  glyph: `<path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap b" d="M30.5 33 H42.5 A2.5 2.5 0 0 1 45 35.5 V41.9 A2.5 2.5 0 0 1 42.5 44.4 H30.5 A2.5 2.5 0 0 1 28 41.9 V35.5 A2.5 2.5 0 0 1 30.5 33 Z"/><path class="gap i" d="M32.8 33 V28.8 H40.2 V33"/><g data-part="mark"><path class="i" d="M30.5 33 H42.5 A2.5 2.5 0 0 1 45 35.5 V41.9 A2.5 2.5 0 0 1 42.5 44.4 H30.5 A2.5 2.5 0 0 1 28 41.9 V35.5 A2.5 2.5 0 0 1 30.5 33 Z"/><path class="i" d="M32.8 33 V28.8 H40.2 V33"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M30.5 33 H42.5 A2.5 2.5 0 0 1 45 35.5 V41.9 A2.5 2.5 0 0 1 42.5 44.4 H30.5 A2.5 2.5 0 0 1 28 41.9 V35.5 A2.5 2.5 0 0 1 30.5 33 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M32.8 33 V28.8 H40.2 V33" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.5 33 H42.5 A2.5 2.5 0 0 1 45 35.5 V41.9 A2.5 2.5 0 0 1 42.5 44.4 H30.5 A2.5 2.5 0 0 1 28 41.9 V35.5 A2.5 2.5 0 0 1 30.5 33 Z" fill="none" stroke="#FF8F4A"/><path d="M32.8 33 V28.8 H40.2 V33" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", verb: "press", depth: 1.8, sfx: "clasp", delay: 150}],
};
