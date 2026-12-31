// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "music-note-search-simple",
  label: "Music note search simple",
  group: "Sound actions",
  story: "Note swings, lens looks round",
  color: "#12B8A6",
  accent: "#FFC83D",
  body: "ui",
  size: 0.3,
  simple: "music-note-search",
  line: `<g data-part="base"><path class="s" d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z"/><path d="M15.72 32.4 L15.72 10.84 L35.08 6.44 L35.08 22.3"/><path d="M25.7 26.32 L26.01 25.65 L26.41 25.04 L26.91 24.49 L27.48 24.03 L28.11 23.65 L28.79 23.38 L29.75 23.18 L30.49 23.17"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z"/><path class="b" d="M35.08 28 A4.84 4.84 0 0 1 30.24 32.84 A4.84 4.84 0 0 1 25.4 28 A4.84 4.84 0 0 1 30.24 23.16 A4.84 4.84 0 0 1 35.08 28 Z"/><path class="i" d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M35.08 28 A4.84 4.84 0 0 1 30.24 32.84 A4.84 4.84 0 0 1 25.4 28 A4.84 4.84 0 0 1 30.24 23.16 A4.84 4.84 0 0 1 35.08 28 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56" fill="none" stroke="#12B8A6"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#FFC83D"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 6], amp: 8, cycles: 1, tone: "none", sfx: "music", part: "base"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
