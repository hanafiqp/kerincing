// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "music-note-minus-simple",
  label: "Music note minus simple",
  group: "Sound actions",
  story: "Note swings, minus slides",
  color: "#12B8A6",
  accent: "#FF8F4A",
  body: "ui",
  size: 0.3,
  simple: "music-note-minus",
  line: `<g data-part="base"><path class="s" d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z"/><path class="s n" d="M26.22 30.69 L25.61 29.4 L25.4 28 L25.49 27.06 L25.97 25.72 L26.82 24.58 L27.96 23.73 L29.3 23.25 L30.24 23.16 L31.18 23.25 L32.52 23.73 L33.66 24.58 L34.26 25.31 L34.71 26.15 L35.06 27.53 L34.99 28.94 L34.71 29.85 L34.35 30.15 L29.03 30.15 L27.73 30.37 L26.93 30.68 Z"/><path d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56"/><path d="M26.27 30.76 L25.89 30.13 L25.62 29.45 L25.5 28.97 L25.41 28.25 L25.41 27.75 L25.5 27.03 L25.62 26.55 L25.89 25.87 L26.27 25.24 L26.57 24.85 L27.09 24.33 L27.48 24.03 L28.11 23.65 L28.56 23.46 L29.03 23.31 L29.75 23.18 L30.49 23.17 L30.97 23.22 L31.45 23.31 L32.15 23.55 L32.8 23.89 L33.2 24.17 L33.75 24.67 L34.21 25.24 L34.59 25.87 L34.78 26.32 L34.93 26.79 L35.06 27.51 L35.08 28 L35.02 28.73 L34.86 29.45 L34.69 29.91"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z"/><path class="b" d="M35.08 28 A4.84 4.84 0 0 1 30.24 32.84 A4.84 4.84 0 0 1 25.4 28 A4.84 4.84 0 0 1 30.24 23.16 A4.84 4.84 0 0 1 35.08 28 Z"/><path class="i" d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M35.08 28 A4.84 4.84 0 0 1 30.24 32.84 A4.84 4.84 0 0 1 25.4 28 A4.84 4.84 0 0 1 30.24 23.16 A4.84 4.84 0 0 1 35.08 28 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56" fill="none" stroke="#12B8A6"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 6], amp: 8, cycles: 1, tone: "none", sfx: "music", part: "base"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
