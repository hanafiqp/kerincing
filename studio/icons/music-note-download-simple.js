// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "music-note-download-simple",
  label: "Music note download simple",
  group: "Sound actions",
  story: "Note swings, arrow drops in",
  color: "#12B8A6",
  accent: "#FFC83D",
  body: "ui",
  size: 0.3,
  simple: "music-note-download",
  line: `<g data-part="base"><path class="s" d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z"/><path class="s n" d="M25.77 29.85 L25.49 28.94 L25.4 28 L25.49 27.06 L25.77 26.15 L26.22 25.31 L26.82 24.58 L27.55 23.98 L28.39 23.53 L29.77 23.18 L30.71 23.18 L31.64 23.37 L31.43 23.81 L30.94 24.47 L30.56 25.23 L30.06 26.84 L28.23 27.59 L28 27.82 L27.41 28.16 L27 28.67 L26.72 28.88 L26.17 29.7 Z"/><path d="M15.72 32.4 L15.72 10.84 L35.08 6.44 L35.08 21.31"/><path d="M25.79 29.91 L25.55 29.21 L25.42 28.49 L25.4 28 L25.46 27.27 L25.62 26.55 L25.89 25.87 L26.27 25.24 L26.57 24.85 L27.09 24.33 L27.48 24.03 L28.11 23.65 L28.79 23.38 L29.27 23.26 L29.99 23.17 L30.73 23.18 L31.45 23.31"/></g><g data-part="mark"><path class="liq" d="M36.5 27.6 V37.4 M31.6 33 L36.5 37.9 L41.4 33 M29.3 44.4 H43.7"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z"/><path class="b" d="M35.08 28 A4.84 4.84 0 0 1 30.24 32.84 A4.84 4.84 0 0 1 25.4 28 A4.84 4.84 0 0 1 30.24 23.16 A4.84 4.84 0 0 1 35.08 28 Z"/><path class="i" d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56"/></g><path class="gap i" d="M36.5 27.6 V37.4"/><path class="gap i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="gap i" d="M29.3 44.4 H43.7"/><g data-part="mark"><path class="i" d="M36.5 27.6 V37.4"/><path class="i" d="M31.6 33 L36.5 37.9 L41.4 33"/><path class="i" d="M29.3 44.4 H43.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M35.08 28 A4.84 4.84 0 0 1 30.24 32.84 A4.84 4.84 0 0 1 25.4 28 A4.84 4.84 0 0 1 30.24 23.16 A4.84 4.84 0 0 1 35.08 28 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56" fill="none" stroke="#12B8A6"/></g><path d="M36.5 27.6 V37.4" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 27.6 V37.4" fill="none" stroke="#FFC83D"/><path d="M31.6 33 L36.5 37.9 L41.4 33" fill="none" stroke="#FFC83D"/><path d="M29.3 44.4 H43.7" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 6], amp: 8, cycles: 1, tone: "none", sfx: "music", part: "base"}, {verb: "slide", part: "mark", by: [0, 3.5], hold: 80, sfx: "drop", delay: 150}],
};
