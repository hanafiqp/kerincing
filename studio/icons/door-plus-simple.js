// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "door-plus-simple",
  label: "Door plus simple",
  group: "Room & key actions",
  story: "Someone knocks, plus spins in",
  color: "#2E7DD1",
  accent: "#FFC83D",
  body: "wood",
  size: 3,
  simple: "door-plus",
  line: `<g data-part="base"><path class="s n" d="M22.99 37.24 L9.56 37.24 L9.56 9.08 L9.68 8.17 L10.03 7.32 L10.29 6.94 L10.94 6.29 L11.73 5.83 L12.62 5.59 L13.08 5.56 L29.38 5.59 L30.27 5.83 L31.06 6.29 L31.71 6.94 L32.17 7.73 L32.41 8.62 L32.44 9.08 L32.44 24.4 L31.1 26.12 L30.49 27.41 L30.15 28.78 L30.16 29.56 L30.02 30.11 L28.61 30.19 L27.89 30.32 L27.24 30.56 L25.96 31.2 L24.9 32.11 L24.4 32.63 L24.03 33.21 L23.46 34.48 L23.27 35.15 L23.2 36.54 Z"/><path d="M9.56 37.24 L9.57 8.84 L9.69 8.13 L9.85 7.68 L10.07 7.25 L10.35 6.86 L10.68 6.51 L11.05 6.2 L11.46 5.95 L12.13 5.69 L12.6 5.59 L13.08 5.56 L28.92 5.56 L29.64 5.63 L30.32 5.85 L30.75 6.07 L31.32 6.51 L31.65 6.86 L32.05 7.46 L32.31 8.13 L32.43 8.84 L32.44 24.53"/><circle class="pt" cx="25.4" cy="22.28" r="2.4"/><path d="M4.28 37.24 L23 37.24"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24"/><path class="i" d="M4.28 37.24 H37.72"/><circle class="ko pt" cx="25.4" cy="22.28" r="2.4"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24" fill="#2E7DD1" stroke="#2E7DD1"/><path d="M4.28 37.24 H37.72" fill="none" stroke="#2E7DD1"/><circle cx="25.4" cy="22.28" r="2.4" fill="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#FFC83D"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "knock", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
