// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "elevator-check-simple",
  label: "Elevator button check simple",
  group: "Room & key actions",
  story: "Lift arrives, check lands",
  color: "#F2A81D",
  accent: "#2FC274",
  body: "metal",
  size: 3,
  simple: "elevator-check",
  line: `<g data-part="base"><path class="s n" d="M22.99 38.12 L9.07 38.09 L8.11 37.87 L7.22 37.45 L6.45 36.83 L5.83 36.06 L5.6 35.63 L5.27 34.7 L5.16 33.72 L5.19 8.59 L5.27 8.1 L5.6 7.17 L5.83 6.74 L6.45 5.97 L6.82 5.64 L7.65 5.12 L8.58 4.79 L9.07 4.71 L32.93 4.71 L33.89 4.93 L34.78 5.35 L35.55 5.97 L36.17 6.74 L36.4 7.17 L36.73 8.1 L36.84 9.08 L36.84 29.28 L36.34 30.05 L35.57 31.02 L34.18 32.55 L32.49 31.38 L31.55 30.99 L30.53 30.7 L29.6 30.66 L28.65 30.72 L27.67 30.89 L25.96 31.68 L24.6 32.92 L24.07 33.68 L23.37 35.37 L23.11 37.18 Z"/><path d="M22.99 38.12 L9.56 38.12 L8.82 38.06 L7.88 37.79 L7.43 37.57 L6.82 37.16 L6.12 36.46 L5.6 35.63 L5.27 34.7 L5.16 33.72 L5.17 8.83 L5.33 7.86 L5.71 6.95 L5.97 6.53 L6.45 5.97 L7.22 5.35 L7.65 5.12 L8.34 4.85 L9.07 4.71 L9.56 4.68 L32.44 4.68 L33.18 4.74 L33.89 4.93 L34.57 5.23 L35.18 5.64 L35.88 6.34 L36.4 7.17 L36.73 8.1 L36.83 8.83 L36.84 29.24"/><path d="M14.84 28.44 V14.36 M10.88 18.32 L14.84 14.36 L18.8 18.32"/><path d="M27.16 14.36 V28.44 M23.2 24.48 L27.16 28.44 L31.12 24.48"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M9.56 4.68 H32.44 A4.4 4.4 0 0 1 36.84 9.08 V33.72 A4.4 4.4 0 0 1 32.44 38.12 H9.56 A4.4 4.4 0 0 1 5.16 33.72 V9.08 A4.4 4.4 0 0 1 9.56 4.68 Z"/><path class="ko i" d="M14.84 28.44 V14.36"/><path class="ko i" d="M10.88 18.32 L14.84 14.36 L18.8 18.32"/><path class="ko i" d="M27.16 14.36 V28.44"/><path class="ko i" d="M23.2 24.48 L27.16 28.44 L31.12 24.48"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M9.56 4.68 H32.44 A4.4 4.4 0 0 1 36.84 9.08 V33.72 A4.4 4.4 0 0 1 32.44 38.12 H9.56 A4.4 4.4 0 0 1 5.16 33.72 V9.08 A4.4 4.4 0 0 1 9.56 4.68 Z" fill="#F2A81D" stroke="#F2A81D"/><path d="M14.84 28.44 V14.36" fill="none" stroke="#fff"/><path d="M10.88 18.32 L14.84 14.36 L18.8 18.32" fill="none" stroke="#fff"/><path d="M27.16 14.36 V28.44" fill="none" stroke="#fff"/><path d="M23.2 24.48 L27.16 28.44 L31.12 24.48" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.6, sfx: "ping", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
