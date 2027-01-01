// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-mail-simple",
  label: "User mail simple",
  group: "User roles",
  story: "Head turns, letter hops",
  color: "#12B5CB",
  accent: "#FFC83D",
  body: "creature",
  size: 0.8,
  simple: "user-mail",
  line: `<path class="s n" d="M21.5 42 L4.5 42 L4.61 40.14 L5.05 37.98 L5.46 36.78 L5.98 35.66 L6.61 34.61 L7.34 33.64 L8.17 32.75 L9.1 31.93 L10.11 31.2 L11.21 30.56 L12.4 29.99 L13.66 29.52 L15 29.13 L16.42 28.84 L19.44 28.52 L22.34 28.57 L22.31 29.19 L21.91 30.23 L21.79 30.77 L21.63 32.43 L21.7 35.11 L21.62 36.13 L21.7 36.65 L21.6 37.16 L21.62 38.7 L21.7 39.21 L21.6 40.29 L21.69 41.37 Z"/><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><g data-part="mark"><path class="s ac" d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z"/><path d="M29.2 32.4 L36.5 38 L43.8 32.4"/></g><path d="M4.5 42 L4.56 40.58 L4.79 39.01 L5.18 37.53 L5.73 36.16 L6.43 34.89 L7.26 33.73 L8.24 32.68 L9.35 31.74 L10.58 30.91 L11.93 30.2 L13.61 29.54 L15.19 29.09 L16.87 28.76 L18.64 28.57 L20.5 28.5 L22.36 28.57"/>`,
  glyph: `<path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap b" d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z"/><path class="gap i" d="M29.2 32.4 L36.5 38 L43.8 32.4"/><g data-part="mark"><path class="i" d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z"/><path class="i" d="M29.2 32.4 L36.5 38 L43.8 32.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29.2 32.4 L36.5 38 L43.8 32.4" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.5 30 H42.5 A2.5 2.5 0 0 1 45 32.5 V41.1 A2.5 2.5 0 0 1 42.5 43.6 H30.5 A2.5 2.5 0 0 1 28 41.1 V32.5 A2.5 2.5 0 0 1 30.5 30 Z" fill="none" stroke="#FFC83D"/><path d="M29.2 32.4 L36.5 38 L43.8 32.4" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "mark", verb: "slide", by: [0, -2.6], hold: 70, sfx: "rustle", delay: 150}],
};
