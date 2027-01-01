// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "door-bell-simple",
  label: "Door bell simple",
  group: "Room & key actions",
  story: "Someone knocks, bell rings",
  color: "#2E7DD1",
  accent: "#FFC83D",
  body: "wood",
  size: 3,
  simple: "door-bell",
  line: `<g data-part="base"><path class="s n" d="M22.49 37.24 L9.56 37.24 L9.56 9.08 L9.68 8.17 L9.83 7.73 L10.29 6.94 L10.59 6.59 L11.32 6.03 L11.73 5.83 L12.62 5.59 L13.08 5.56 L28.92 5.56 L29.83 5.68 L30.27 5.83 L31.06 6.29 L31.71 6.94 L32.17 7.73 L32.41 8.62 L32.44 9.08 L32.44 21.92 L31.82 22.66 L30.38 23.33 L29.04 24.15 L28.43 24.65 L27.32 25.74 L25.98 27.61 L25.09 29.68 L24.57 31.79 L24.39 34.55 L23.2 36.5 Z"/><path d="M9.56 37.24 L9.57 8.84 L9.69 8.13 L9.85 7.68 L10.07 7.25 L10.51 6.68 L10.86 6.35 L11.25 6.07 L11.68 5.85 L12.13 5.69 L12.6 5.59 L13.08 5.56 L28.92 5.56 L29.4 5.59 L30.1 5.76 L30.75 6.07 L31.14 6.35 L31.65 6.86 L32.05 7.46 L32.31 8.13 L32.43 8.84 L32.44 22.29"/><circle class="pt" cx="25.4" cy="22.28" r="2.4"/><path d="M4.28 37.24 L22.5 37.24"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z"/><path class="liq" d="M35 45.2 H38"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24"/><path class="i" d="M4.28 37.24 H37.72"/><circle class="ko pt" cx="25.4" cy="22.28" r="2.4"/></g><path class="gap b" d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z"/><path class="gap i" d="M35 45.2 H38"/><g data-part="mark"><path class="i" d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z"/><path class="i" d="M35 45.2 H38"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24" fill="#2E7DD1" stroke="#2E7DD1"/><path d="M4.28 37.24 H37.72" fill="none" stroke="#2E7DD1"/><circle cx="25.4" cy="22.28" r="2.4" fill="#fff"/></g><path d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M35 45.2 H38" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 C32.6 28.2 30.8 30.8 30.8 33.8 V36.4 L28.6 39.8 H44.4 L42.2 36.4 V33.8 C42.2 30.8 40.4 28.2 36.5 28.2 Z" fill="none" stroke="#FFC83D"/><path d="M35 45.2 H38" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "knock", part: "base"}, {part: "mark", verb: "ring", pivot: [36.5, 36.5], amp: 18, cycles: 3, tone: "none", sfx: "bike-bell", delay: 150}],
};
