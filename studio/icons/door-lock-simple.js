// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "door-lock-simple",
  label: "Door lock simple",
  group: "Room & key actions",
  story: "Someone knocks, lock snaps",
  color: "#2E7DD1",
  accent: "#FFC83D",
  body: "wood",
  size: 3,
  simple: "door-lock",
  line: `<g data-part="base"><path class="s n" d="M22.49 37.24 L9.56 37.24 L9.59 8.62 L9.68 8.17 L10.03 7.32 L10.59 6.59 L11.32 6.03 L11.73 5.83 L12.62 5.59 L13.08 5.56 L29.38 5.59 L30.27 5.83 L31.06 6.29 L31.71 6.94 L32.17 7.73 L32.41 8.62 L32.44 9.08 L32.44 20.94 L31.79 21.68 L30.33 22.49 L29.05 23.53 L27.53 25.41 L26.49 27.52 L26.07 28.97 L25.98 29.72 L24.4 31.33 L23.27 33.35 L22.97 34.09 L22.63 36.43 Z"/><path d="M9.56 37.24 L9.57 8.84 L9.69 8.13 L9.85 7.68 L10.07 7.25 L10.51 6.68 L11.05 6.2 L11.46 5.95 L11.9 5.76 L12.36 5.63 L12.84 5.57 L28.67 5.56 L29.4 5.59 L29.87 5.69 L30.32 5.85 L30.95 6.2 L31.32 6.51 L31.65 6.86 L32.05 7.46 L32.31 8.13 L32.43 8.84 L32.44 21.29"/><circle class="pt" cx="25.4" cy="22.28" r="2.4"/><path d="M4.28 37.24 L22.5 37.24"/></g><g data-part="mark"><path class="s ac" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="liq" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24"/><path class="i" d="M4.28 37.24 H37.72"/><circle class="ko pt" cx="25.4" cy="22.28" r="2.4"/></g><path class="gap b" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><path class="gap i" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/><g data-part="mark"><path class="i" d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z"/><g data-part="shackle"><path class="i" d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24" fill="#2E7DD1" stroke="#2E7DD1"/><path d="M4.28 37.24 H37.72" fill="none" stroke="#2E7DD1"/><circle cx="25.4" cy="22.28" r="2.4" fill="#fff"/></g><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31 34.5 H42 A2 2 0 0 1 44 36.5 V42.1 A2 2 0 0 1 42 44.1 H31 A2 2 0 0 1 29 42.1 V36.5 A2 2 0 0 1 31 34.5 Z" fill="none" stroke="#FFC83D"/><g data-part="shackle"><path d="M32.2 34.5 V31.2 A4.3 4.3 0 0 1 40.8 31.2 V34.5" fill="none" stroke="#FFC83D"/></g></g></g></svg>`,
  parts: {base: null, mark: null, shackle: "mark"},
  motion: [{verb: "press", depth: 1.8, sfx: "knock", part: "base"}, {verb: "slide", part: "shackle", by: [0, -3], hold: 320, sfx: "latch", delay: 150}],
};
