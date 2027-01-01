// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "door-warning-simple",
  label: "Door warning simple",
  group: "Room & key actions",
  story: "Someone knocks, warning wobbles",
  color: "#2E7DD1",
  accent: "#FFC83D",
  body: "wood",
  size: 3,
  simple: "door-warning",
  line: `<g data-part="base"><path class="s n" d="M29.95 37.24 L9.56 37.24 L9.56 9.08 L9.68 8.17 L9.83 7.73 L10.29 6.94 L10.59 6.59 L11.32 6.03 L12.17 5.68 L13.08 5.56 L29.38 5.59 L29.83 5.68 L30.68 6.03 L31.06 6.29 L31.71 6.94 L32.17 7.73 L32.41 8.62 L32.44 9.08 L32.44 22.91 L31.93 23.82 L31.39 24.45 L30.94 25.19 L30.56 25.94 L30.29 26.78 L30.15 27.7 L30.11 29.49 L30.17 32.16 L30.11 33.12 L30.19 34.03 L30.1 36.9 Z"/><path d="M9.56 37.24 L9.57 8.84 L9.69 8.13 L9.85 7.68 L10.07 7.25 L10.51 6.68 L10.86 6.35 L11.25 6.07 L11.68 5.85 L12.13 5.69 L12.6 5.59 L13.08 5.56 L28.92 5.56 L29.4 5.59 L30.1 5.76 L30.75 6.07 L31.14 6.35 L31.65 6.86 L32.05 7.46 L32.31 8.13 L32.43 8.84 L32.44 23.04"/><circle class="pt" cx="25.4" cy="22.28" r="2.4"/><path d="M4.28 37.24 L29.98 37.24"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24"/><path class="i" d="M4.28 37.24 H37.72"/><circle class="ko pt" cx="25.4" cy="22.28" r="2.4"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 37.24 V9.08 A3.52 3.52 0 0 1 13.08 5.56 H28.92 A3.52 3.52 0 0 1 32.44 9.08 V37.24" fill="#2E7DD1" stroke="#2E7DD1"/><path d="M4.28 37.24 H37.72" fill="none" stroke="#2E7DD1"/><circle cx="25.4" cy="22.28" r="2.4" fill="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.8, sfx: "knock", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
