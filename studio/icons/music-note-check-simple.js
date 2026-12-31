// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "music-note-check-simple",
  label: "Music note check simple",
  group: "Sound actions",
  story: "Note swings, check lands",
  color: "#12B8A6",
  accent: "#FFC83D",
  body: "ui",
  size: 0.3,
  simple: "music-note-check",
  line: `<g data-part="base"><path class="s" d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z"/><path class="s n" d="M26.5 31.07 L25.77 29.85 L25.42 28.47 L25.49 27.06 L25.97 25.72 L26.82 24.58 L27.96 23.73 L29.3 23.25 L30.71 23.18 L31.64 23.37 L32.93 23.98 L33.66 24.58 L34.51 25.72 L34.99 27.06 L35.08 28 L34.99 28.94 L34.71 29.85 L33.98 31.07 L33.31 31.74 L32.97 31.65 L32.41 31.32 L31.58 30.95 L30.77 30.75 L29.65 30.61 L28.56 30.68 L27.52 30.93 L27.04 31.13 Z"/><path d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56"/><path d="M26.57 31.15 L26.13 30.56 L25.79 29.91 L25.55 29.21 L25.42 28.49 L25.41 27.75 L25.5 27.03 L25.62 26.55 L25.89 25.87 L26.27 25.24 L26.73 24.67 L27.09 24.33 L27.68 23.89 L28.33 23.55 L29.03 23.31 L29.75 23.18 L30.49 23.17 L31.21 23.26 L31.92 23.46 L32.59 23.77 L33.2 24.17 L33.75 24.67 L34.21 25.24 L34.59 25.87 L34.86 26.55 L35.02 27.27 L35.08 28 L35.02 28.73 L34.93 29.21 L34.69 29.91 L34.35 30.56 L33.91 31.15 L33.39 31.67"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z"/><path class="b" d="M35.08 28 A4.84 4.84 0 0 1 30.24 32.84 A4.84 4.84 0 0 1 25.4 28 A4.84 4.84 0 0 1 30.24 23.16 A4.84 4.84 0 0 1 35.08 28 Z"/><path class="i" d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M35.08 28 A4.84 4.84 0 0 1 30.24 32.84 A4.84 4.84 0 0 1 25.4 28 A4.84 4.84 0 0 1 30.24 23.16 A4.84 4.84 0 0 1 35.08 28 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56" fill="none" stroke="#12B8A6"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 6], amp: 8, cycles: 1, tone: "none", sfx: "music", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
