// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "router-bolt-simple",
  label: "Router bolt simple",
  group: "Hardware",
  story: "Lights go out, bolt zaps",
  color: "#DB2777",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.9,
  simple: "router-bolt",
  line: `<g data-part="base"><path class="s n" d="M24.74 37.24 L7.8 37.24 L6.89 37.12 L6.04 36.77 L5.66 36.51 L5.01 35.86 L4.55 35.07 L4.31 34.18 L4.31 27.98 L4.55 27.09 L4.75 26.68 L5.31 25.95 L6.04 25.39 L6.45 25.19 L7.34 24.95 L7.8 24.92 L32.71 24.92 L32.38 25.86 L30.38 28.19 L30.08 28.68 L29.35 29.46 L28.4 30.73 L27.66 31.51 L26.6 32.81 L25.97 33.79 L25.36 35.45 L25.3 36.62 Z"/><path d="M21 24.92 V19.2"/><path d="M24.98 37.24 L7.8 37.24 L7.08 37.17 L6.62 37.04 L6.18 36.85 L5.77 36.6 L5.4 36.29 L4.92 35.75 L4.67 35.34 L4.48 34.9 L4.31 34.2 L4.28 33.72 L4.29 28.2 L4.35 27.72 L4.48 27.26 L4.79 26.61 L5.23 26.04 L5.58 25.71 L5.97 25.43 L6.4 25.21 L6.85 25.05 L7.56 24.93 L32.95 24.92"/><circle class="pt" cx="12.2" cy="31.08" r="2.4"/><circle class="pt" cx="19.24" cy="31.08" r="2.4"/><path d="M15.72 13.66 A7.48 7.48 0 0 1 26.28 13.66"/><path d="M10.7 7.58 A14.52 14.52 0 0 1 31.3 7.58"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 24.92 H34.2 A3.52 3.52 0 0 1 37.72 28.44 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V28.44 A3.52 3.52 0 0 1 7.8 24.92 Z"/><path class="i" d="M21 24.92 V19.2"/><path class="i" d="M15.72 13.66 A7.48 7.48 0 0 1 26.28 13.66"/><path class="i" d="M10.7 7.58 A14.52 14.52 0 0 1 31.3 7.58"/><circle class="ko pt" cx="12.2" cy="31.08" r="2.4"/><circle class="ko pt" cx="19.24" cy="31.08" r="2.4"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 24.92 H34.2 A3.52 3.52 0 0 1 37.72 28.44 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V28.44 A3.52 3.52 0 0 1 7.8 24.92 Z" fill="#DB2777" stroke="#DB2777"/><path d="M21 24.92 V19.2" fill="none" stroke="#DB2777"/><path d="M15.72 13.66 A7.48 7.48 0 0 1 26.28 13.66" fill="none" stroke="#DB2777"/><path d="M10.7 7.58 A14.52 14.52 0 0 1 31.3 7.58" fill="none" stroke="#DB2777"/><circle cx="12.2" cy="31.08" r="2.4" fill="#fff"/><circle cx="19.24" cy="31.08" r="2.4" fill="#fff"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "beep", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
