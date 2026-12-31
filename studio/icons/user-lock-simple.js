// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-lock-simple",
  label: "User lock simple",
  group: "Users",
  story: "Head turns, lock snaps",
  color: "#12B5CB",
  accent: "#FFC83D",
  body: "creature",
  size: 0.8,
  simple: "user-lock",
  line: `<g data-part="body"><path class="s n" d="M22 42 L4.5 42 L4.56 40.59 L4.83 38.82 L5.17 37.57 L5.62 36.4 L6.18 35.3 L7.09 33.95 L7.89 33.03 L8.78 32.19 L9.76 31.44 L11.21 30.56 L12.81 29.83 L14.1 29.38 L15.47 29.02 L16.9 28.76 L18.92 28.55 L20.5 28.5 L22.08 28.55 L24.1 28.76 L25.53 29.02 L25.59 29.61 L23.79 31.51 L23.22 32.42 L22.72 33.39 L22.55 33.91 L22.26 34.97 L22.16 36.06 L22.17 41.27 Z"/><path d="M4.5 42 L4.59 40.35 L4.89 38.58 L5.32 37.13 L6.01 35.61 L6.77 34.38 L7.81 33.12 L9.02 32 L10.4 31.02 L11.93 30.2 L13.61 29.54 L15.42 29.03 L17.37 28.69 L19.43 28.52 L21.57 28.52 L23.63 28.69 L25.58 29.03"/></g><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><g data-part="mark"><path class="s ac" d="M30.5 34.5 H42 A2 2 0 0 1 44 36.5 V42.3 A2 2 0 0 1 42 44.3 H30.5 A2 2 0 0 1 28.5 42.3 V36.5 A2 2 0 0 1 30.5 34.5 Z"/><g data-part="shackle"><path class="liq" d="M31.8 34.5 V31.2 A4.4 4.4 0 0 1 40.6 31.2 V34.5"/></g></g>`,
  glyph: `<g data-part="body"><path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/></g><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap b" d="M30.5 34.5 H42 A2 2 0 0 1 44 36.5 V42.3 A2 2 0 0 1 42 44.3 H30.5 A2 2 0 0 1 28.5 42.3 V36.5 A2 2 0 0 1 30.5 34.5 Z"/><path class="gap i" d="M31.8 34.5 V31.2 A4.4 4.4 0 0 1 40.6 31.2 V34.5"/><g data-part="mark"><path class="i" d="M30.5 34.5 H42 A2 2 0 0 1 44 36.5 V42.3 A2 2 0 0 1 42 44.3 H30.5 A2 2 0 0 1 28.5 42.3 V36.5 A2 2 0 0 1 30.5 34.5 Z"/><g data-part="shackle"><path class="i" d="M31.8 34.5 V31.2 A4.4 4.4 0 0 1 40.6 31.2 V34.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="body"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/></g><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M30.5 34.5 H42 A2 2 0 0 1 44 36.5 V42.3 A2 2 0 0 1 42 44.3 H30.5 A2 2 0 0 1 28.5 42.3 V36.5 A2 2 0 0 1 30.5 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M31.8 34.5 V31.2 A4.4 4.4 0 0 1 40.6 31.2 V34.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M30.5 34.5 H42 A2 2 0 0 1 44 36.5 V42.3 A2 2 0 0 1 42 44.3 H30.5 A2 2 0 0 1 28.5 42.3 V36.5 A2 2 0 0 1 30.5 34.5 Z" fill="none" stroke="#FFC83D"/><g data-part="shackle"><path d="M31.8 34.5 V31.2 A4.4 4.4 0 0 1 40.6 31.2 V34.5" fill="none" stroke="#FFC83D"/></g></g></g></svg>`,
  parts: {body: null, head: null, mark: null, shackle: "mark"},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {part: "shackle", delay: 150, verb: "slide", by: [0, -2.5], hold: 320, sfx: "latch"}],
};
