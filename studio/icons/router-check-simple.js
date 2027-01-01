// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "router-check-simple",
  label: "Router check simple",
  group: "Hardware",
  story: "Lights go out, check lands",
  color: "#DB2777",
  accent: "#2FC274",
  body: "plastic",
  size: 0.9,
  simple: "router-check",
  line: `<g data-part="base"><path class="s n" d="M22.74 37.24 L7.8 37.24 L6.89 37.12 L6.04 36.77 L5.66 36.51 L5.01 35.86 L4.55 35.07 L4.31 34.18 L4.28 28.44 L4.31 27.98 L4.55 27.09 L5.01 26.3 L5.31 25.95 L6.04 25.39 L6.89 25.04 L7.8 24.92 L34.2 24.92 L35.11 25.04 L35.96 25.39 L36.69 25.95 L36.99 26.3 L37.45 27.09 L37.69 27.98 L36.99 29.27 L36.47 29.95 L34.23 32.52 L32.6 31.42 L31.66 31.02 L30.65 30.72 L29.65 30.61 L28.68 30.67 L27.78 30.9 L26.88 31.22 L26.06 31.68 L25.27 32.24 L24.61 32.91 L24.08 33.67 L23.69 34.51 L23.37 35.38 L23.21 36.3 Z"/><path d="M21 24.92 V19.2"/><path d="M22.99 37.24 L7.56 37.23 L7.08 37.17 L6.62 37.04 L6.18 36.85 L5.77 36.6 L5.23 36.12 L4.79 35.55 L4.48 34.9 L4.35 34.44 L4.28 33.72 L4.28 28.44 L4.31 27.96 L4.41 27.49 L4.67 26.82 L4.92 26.41 L5.23 26.04 L5.58 25.71 L5.97 25.43 L6.4 25.21 L6.85 25.05 L7.32 24.95 L7.8 24.92 L34.44 24.93 L34.92 24.99 L35.6 25.21 L36.23 25.56 L36.77 26.04 L37.08 26.41 L37.43 27.04 L37.65 27.72 L37.71 28.2"/><circle class="pt" cx="12.2" cy="31.08" r="2.4"/><circle class="pt" cx="19.24" cy="31.08" r="2.4"/><path d="M15.72 13.66 A7.48 7.48 0 0 1 26.28 13.66"/><path d="M10.7 7.58 A14.52 14.52 0 0 1 31.3 7.58"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.8 24.92 H34.2 A3.52 3.52 0 0 1 37.72 28.44 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V28.44 A3.52 3.52 0 0 1 7.8 24.92 Z"/><path class="i" d="M21 24.92 V19.2"/><path class="i" d="M15.72 13.66 A7.48 7.48 0 0 1 26.28 13.66"/><path class="i" d="M10.7 7.58 A14.52 14.52 0 0 1 31.3 7.58"/><circle class="ko pt" cx="12.2" cy="31.08" r="2.4"/><circle class="ko pt" cx="19.24" cy="31.08" r="2.4"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.8 24.92 H34.2 A3.52 3.52 0 0 1 37.72 28.44 V33.72 A3.52 3.52 0 0 1 34.2 37.24 H7.8 A3.52 3.52 0 0 1 4.28 33.72 V28.44 A3.52 3.52 0 0 1 7.8 24.92 Z" fill="#DB2777" stroke="#DB2777"/><path d="M21 24.92 V19.2" fill="none" stroke="#DB2777"/><path d="M15.72 13.66 A7.48 7.48 0 0 1 26.28 13.66" fill="none" stroke="#DB2777"/><path d="M10.7 7.58 A14.52 14.52 0 0 1 31.3 7.58" fill="none" stroke="#DB2777"/><circle cx="12.2" cy="31.08" r="2.4" fill="#fff"/><circle cx="19.24" cy="31.08" r="2.4" fill="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "beep", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
