// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "music-note-heart-simple",
  label: "Music note heart simple",
  group: "Sound actions",
  story: "Note swings, heart beats",
  color: "#12B8A6",
  accent: "#FF5C93",
  body: "ui",
  size: 0.3,
  simple: "music-note-heart",
  line: `<g data-part="base"><path class="s" d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z"/><path class="s n" d="M25.42 28.47 L25.49 27.06 L25.97 25.72 L26.82 24.58 L27.96 23.73 L29.3 23.25 L30.24 23.16 L31.18 23.25 L32.52 23.73 L33.66 24.58 L33.38 24.9 L32.64 24.89 L32.31 25 L31.57 25.06 L31.23 25.19 L30.49 25.31 L29.11 25.85 L27.2 27.03 L26.12 28.08 L25.8 28.29 Z"/><path d="M15.72 32.4 L15.72 10.84 L35.08 6.44 L35.08 24.78"/><path d="M25.42 28.49 L25.41 27.75 L25.5 27.03 L25.7 26.32 L26.01 25.65 L26.41 25.04 L27.09 24.33 L27.68 23.89 L28.33 23.55 L29.03 23.31 L29.99 23.17 L30.73 23.18 L31.45 23.31 L32.15 23.55 L32.8 23.89 L33.39 24.33 L33.91 24.85"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z"/><path class="b" d="M35.08 28 A4.84 4.84 0 0 1 30.24 32.84 A4.84 4.84 0 0 1 25.4 28 A4.84 4.84 0 0 1 30.24 23.16 A4.84 4.84 0 0 1 35.08 28 Z"/><path class="i" d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M35.08 28 A4.84 4.84 0 0 1 30.24 32.84 A4.84 4.84 0 0 1 25.4 28 A4.84 4.84 0 0 1 30.24 23.16 A4.84 4.84 0 0 1 35.08 28 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56" fill="none" stroke="#12B8A6"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 6], amp: 8, cycles: 1, tone: "none", sfx: "music", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
