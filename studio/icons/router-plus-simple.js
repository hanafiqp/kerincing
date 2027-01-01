// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "router-plus-simple",
  label: "Router plus simple",
  group: "Hardware",
  story: "Lights go out, plus spins in",
  color: "#DB2777",
  accent: "#5B7CFF",
  body: "plastic",
  size: 0.9,
  simple: "router-plus",
  line: `<g data-part="base"><path class="s n" d="M22.74 37.24 L7.8 37.24 L6.89 37.12 L6.04 36.77 L5.66 36.51 L5.01 35.86 L4.55 35.07 L4.31 34.18 L4.31 27.98 L4.55 27.09 L5.01 26.3 L5.31 25.95 L6.04 25.39 L6.89 25.04 L7.8 24.92 L31.71 24.92 L31.41 25.74 L31.03 26.27 L30.44 27.44 L30.15 28.77 L30.13 30.14 L28.76 30.17 L27.42 30.46 L26.79 30.71 L25.64 31.4 L24.72 32.32 L23.64 33.99 L23.26 35.25 L23.2 36.56 Z"/><path d="M21 24.92 V19.2"/><path d="M22.99 37.24 L7.8 37.24 L7.32 37.21 L6.85 37.11 L6.4 36.95 L5.97 36.73 L5.4 36.29 L5.07 35.94 L4.79 35.55 L4.48 34.9 L4.35 34.44 L4.29 33.96 L4.29 28.2 L4.35 27.72 L4.48 27.26 L4.67 26.82 L4.92 26.41 L5.23 26.04 L5.58 25.71 L6.18 25.31 L6.85 25.05 L7.56 24.93 L31.96 24.92"/><circle class="pt" cx="12.2" cy="31.08" r="2.4"/><circle class="pt" cx="19.24" cy="31.08" r="2.4"/><path d="M15.72 13.66 A7.48 7.48 0 0 1 26.28 13.66"/><path d="M10.7 7.58 A14.52 14.52 0 0 1 31.3 7.58"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 24.92 H34.2 A3.52 3.52 0 0 1 37.72 28.44 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V28.44 A3.52 3.52 0 0 1 7.8 24.92 Z"/><path class="i" d="M21 24.92 V19.2"/><path class="i" d="M15.72 13.66 A7.48 7.48 0 0 1 26.28 13.66"/><path class="i" d="M10.7 7.58 A14.52 14.52 0 0 1 31.3 7.58"/><circle class="ko pt" cx="12.2" cy="31.08" r="2.4"/><circle class="ko pt" cx="19.24" cy="31.08" r="2.4"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 24.92 H34.2 A3.52 3.52 0 0 1 37.72 28.44 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V28.44 A3.52 3.52 0 0 1 7.8 24.92 Z" fill="#DB2777" stroke="#DB2777"/><path d="M21 24.92 V19.2" fill="none" stroke="#DB2777"/><path d="M15.72 13.66 A7.48 7.48 0 0 1 26.28 13.66" fill="none" stroke="#DB2777"/><path d="M10.7 7.58 A14.52 14.52 0 0 1 31.3 7.58" fill="none" stroke="#DB2777"/><circle cx="12.2" cy="31.08" r="2.4" fill="#fff"/><circle cx="19.24" cy="31.08" r="2.4" fill="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "beep", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
