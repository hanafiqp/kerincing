// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "towel-stack-check-simple",
  label: "Towel stack check simple",
  group: "Laundry & cleaning actions",
  story: "Towels settle, check lands",
  color: "#F06595",
  accent: "#2FC274",
  body: "cloth",
  size: 0.6,
  simple: "towel-stack-check",
  line: `<g data-part="base"><path class="s n" d="M22.74 36.36 L10.82 36.34 L9.83 36.21 L8.87 35.95 L7.95 35.56 L7.09 35.05 L5.94 34.08 L5.02 32.9 L4.34 31.57 L3.94 30.12 L3.84 28.63 L4.04 27.15 L4.53 25.73 L5.3 24.44 L6.3 23.33 L7.09 22.71 L7.95 22.2 L9.34 21.67 L10.82 21.42 L31.18 21.42 L32.66 21.67 L33.6 21.99 L34.49 22.44 L35.7 23.33 L36.39 24.05 L36.98 24.86 L37.66 26.19 L38.06 27.64 L37.28 28.99 L34.65 32.1 L34.38 32.33 L34.18 32.66 L33.25 31.83 L32.31 31.27 L31.35 30.89 L30.39 30.69 L29.39 30.6 L27.53 30.92 L25.91 31.78 L25.13 32.33 L24.05 33.79 L23.58 34.6 L23.36 35.47 Z"/><path class="s" d="M11.32 21.4 A7.48 7.48 0 0 1 11.32 6.44 H30.68 A7.48 7.48 0 0 1 30.68 21.4 Z"/><path d="M30.68 21.4 L31.43 21.44 L32.17 21.55 L33.37 21.9 L34.49 22.44 L35.51 23.17 L36.06 23.68 L36.55 24.24 L37.24 25.29 L37.57 25.96 L37.82 26.66 L38.09 27.88 M22.99 36.36 L11.32 36.36 L10.08 36.26 L9.34 36.09 L8.63 35.86 L7.51 35.32 L6.49 34.59 L5.94 34.08 L5.45 33.52 L4.88 32.69 L4.43 31.8 L4.11 30.86 L3.88 29.63 L3.84 28.63 L3.94 27.64 L4.18 26.66 L4.53 25.73 L5.02 24.86 L5.61 24.05 L6.3 23.33 L7.3 22.58 L8.17 22.09 L9.1 21.74 L10.32 21.47 L11.32 21.4 M15.72 28.88 L37.22 28.88"/><path d="M15.72 13.92 H37.72"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M30.68 21.4 A7.48 7.48 0 0 1 30.68 36.36 H11.32 A7.48 7.48 0 0 1 11.32 21.4"/><path class="b" d="M11.32 21.4 A7.48 7.48 0 0 1 11.32 6.44 H30.68 A7.48 7.48 0 0 1 30.68 21.4 Z"/><path class="ko i" d="M15.72 28.88 H37.72"/><path class="ko i" d="M15.72 13.92 H37.72"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M30.68 21.4 A7.48 7.48 0 0 1 30.68 36.36 H11.32 A7.48 7.48 0 0 1 11.32 21.4" fill="#F06595" stroke="#F06595"/><path d="M11.32 21.4 A7.48 7.48 0 0 1 11.32 6.44 H30.68 A7.48 7.48 0 0 1 30.68 21.4 Z" fill="#F06595" stroke="#F06595"/><path d="M15.72 28.88 H37.72" fill="none" stroke="#fff"/><path d="M15.72 13.92 H37.72" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "flap", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
