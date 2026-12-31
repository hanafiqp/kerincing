// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "router-warning-simple",
  label: "Router warning simple",
  group: "Hardware",
  story: "Lights go out, warning wobbles",
  color: "#DB2777",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.9,
  simple: "router-warning",
  line: `<g data-part="base"><path class="s n" d="M29.72 37.24 L7.8 37.24 L7.34 37.21 L6.45 36.97 L5.66 36.51 L5.01 35.86 L4.55 35.07 L4.31 34.18 L4.31 27.98 L4.55 27.09 L4.75 26.68 L5.31 25.95 L5.66 25.65 L6.04 25.39 L6.89 25.04 L7.8 24.92 L30.71 24.92 L30.56 25.94 L30.31 26.66 L30.16 27.45 L30.11 32.94 L30.19 33.39 L30.11 34.44 L30.19 35.13 L30.1 35.42 L30.18 36.05 L30.1 36.93 Z"/><path d="M21 24.92 V19.2"/><path d="M29.97 37.24 L7.8 37.24 L7.32 37.21 L6.62 37.04 L6.18 36.85 L5.77 36.6 L5.23 36.12 L4.79 35.55 L4.57 35.12 L4.41 34.67 L4.31 34.2 L4.28 33.72 L4.29 28.2 L4.41 27.49 L4.57 27.04 L4.92 26.41 L5.23 26.04 L5.58 25.71 L6.18 25.31 L6.85 25.05 L7.32 24.95 L7.8 24.92 L30.96 24.92"/><circle class="pt" cx="12.2" cy="31.08" r="2.4"/><circle class="pt" cx="19.24" cy="31.08" r="2.4"/><path d="M15.72 13.66 A7.48 7.48 0 0 1 26.28 13.66"/><path d="M10.7 7.58 A14.52 14.52 0 0 1 31.3 7.58"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 24.92 H34.2 A3.52 3.52 0 0 1 37.72 28.44 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V28.44 A3.52 3.52 0 0 1 7.8 24.92 Z"/><path class="i" d="M21 24.92 V19.2"/><path class="i" d="M15.72 13.66 A7.48 7.48 0 0 1 26.28 13.66"/><path class="i" d="M10.7 7.58 A14.52 14.52 0 0 1 31.3 7.58"/><circle class="ko pt" cx="12.2" cy="31.08" r="2.4"/><circle class="ko pt" cx="19.24" cy="31.08" r="2.4"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 24.92 H34.2 A3.52 3.52 0 0 1 37.72 28.44 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V28.44 A3.52 3.52 0 0 1 7.8 24.92 Z" fill="#DB2777" stroke="#DB2777"/><path d="M21 24.92 V19.2" fill="none" stroke="#DB2777"/><path d="M15.72 13.66 A7.48 7.48 0 0 1 26.28 13.66" fill="none" stroke="#DB2777"/><path d="M10.7 7.58 A14.52 14.52 0 0 1 31.3 7.58" fill="none" stroke="#DB2777"/><circle cx="12.2" cy="31.08" r="2.4" fill="#fff"/><circle cx="19.24" cy="31.08" r="2.4" fill="#fff"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "beep", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
