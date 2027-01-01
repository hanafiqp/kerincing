// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mic-lock-simple",
  label: "Mic lock simple",
  group: "Sound actions",
  story: "Mic drops, lock snaps",
  color: "#6E7BFF",
  accent: "#FFC83D",
  body: "metal",
  size: 0.8,
  simple: "mic-lock",
  line: `<g data-part="head"><path class="s" d="M19 5.02 H19 A6.44 6.44 0 0 1 25.44 11.46 V20.66 A6.44 6.44 0 0 1 19 27.1 H19 A6.44 6.44 0 0 1 12.56 20.66 V11.46 A6.44 6.44 0 0 1 19 5.02 Z"/><path d="M5.2 20.66 L5.28 22.15 L5.58 23.87 L6 25.3 L6.69 26.9 L7.58 28.4 L8.48 29.59 L9.51 30.68 L10.65 31.65 L12.1 32.61 L13.43 33.29 L14.83 33.82 L16.52 34.24 L18.25 34.44 L19.75 34.44 L21.23 34.28 L22.93 33.89 M19 34.46 L19 39.98"/></g><g data-part="mark"><path class="s ac" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="liq" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  glyph: `<g data-part="head"><path class="b" d="M19 5.02 H19 A6.44 6.44 0 0 1 25.44 11.46 V20.66 A6.44 6.44 0 0 1 19 27.1 H19 A6.44 6.44 0 0 1 12.56 20.66 V11.46 A6.44 6.44 0 0 1 19 5.02 Z"/><path class="i" d="M5.2 20.66 A13.8 13.8 0 0 0 32.8 20.66"/><path class="i" d="M19 34.46 V39.98"/></g><path class="gap b" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><path class="gap i" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/><g data-part="mark"><path class="i" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="i" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="head"><path d="M19 5.02 H19 A6.44 6.44 0 0 1 25.44 11.46 V20.66 A6.44 6.44 0 0 1 19 27.1 H19 A6.44 6.44 0 0 1 12.56 20.66 V11.46 A6.44 6.44 0 0 1 19 5.02 Z" fill="#6E7BFF" stroke="#6E7BFF"/><path d="M5.2 20.66 A13.8 13.8 0 0 0 32.8 20.66" fill="none" stroke="#6E7BFF"/><path d="M19 34.46 V39.98" fill="none" stroke="#6E7BFF"/></g><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="none" stroke="#FFC83D"/><g data-part="shackle"><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#FFC83D"/></g></g></g></svg>`,
  parts: {head: null, mark: null, shackle: "mark"},
  motion: [{verb: "press", part: "head", depth: 2, sfx: "click"}, {verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150}],
};
