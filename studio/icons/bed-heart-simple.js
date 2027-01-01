// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bed-heart-simple",
  label: "Bed heart simple",
  group: "Stays",
  story: "Springs give, heart beats",
  color: "#D6336C",
  accent: "#FFC83D",
  body: "wood",
  size: 2,
  simple: "bed-heart",
  line: `<g data-part="base"><path class="s n" d="M24.32 29.76 L18.36 29.76 L18.36 20.52 L32 20.52 L32.99 20.61 L33.96 20.86 L34.86 21.29 L36.04 22.2 L36.69 22.96 L37.18 23.82 L37.53 24.76 L36.95 25.23 L36.42 25.32 L35.88 25.14 L34.77 24.94 L33.04 24.88 L31.31 25.16 L30.17 25.47 L29.04 25.9 L27.46 26.8 L25.66 28.45 L24.91 29.42 Z"/><path class="s" d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z"/><path d="M4.28 9.96 L4.28 34.6 M4.28 29.76 L24.49 29.76"/><path d="M18.36 29.76 L18.36 20.52 L32 20.52 L32.75 20.57 L33.24 20.66 L34.19 20.96 L34.86 21.29 L35.48 21.7 L36.04 22.2 L36.54 22.76 L36.95 23.38 L37.28 24.05 L37.53 24.76"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M18.36 29.76 V20.52 h13.64 a5.72 5.72 0 0 1 5.72 5.72 v3.52"/><path class="b" d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z"/><path class="i" d="M4.28 9.96 v24.64"/><path class="i" d="M4.28 29.76 h33.44"/><path class="i" d="M37.72 26.68 L37.72 34.6"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M18.36 29.76 V20.52 h13.64 a5.72 5.72 0 0 1 5.72 5.72 v3.52" fill="#D6336C" stroke="#D6336C"/><path d="M14.31 21.84 A2.99 2.99 0 0 1 11.32 24.83 A2.99 2.99 0 0 1 8.33 21.84 A2.99 2.99 0 0 1 11.32 18.85 A2.99 2.99 0 0 1 14.31 21.84 Z" fill="#D6336C" stroke="#D6336C"/><path d="M4.28 9.96 v24.64" fill="none" stroke="#D6336C"/><path d="M4.28 29.76 h33.44" fill="none" stroke="#D6336C"/><path d="M37.72 26.68 L37.72 34.6" fill="none" stroke="#D6336C"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 2, sfx: "boing", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
