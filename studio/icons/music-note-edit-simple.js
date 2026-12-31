// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "music-note-edit-simple",
  label: "Music note edit simple",
  group: "Sound actions",
  story: "Note swings, pencil scribbles",
  color: "#12B8A6",
  accent: "#FF8F4A",
  body: "ui",
  size: 0.3,
  simple: "music-note-edit",
  line: `<g data-part="base"><path class="s" d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z"/><path class="s n" d="M27.17 31.74 L26.22 30.69 L25.61 29.4 L25.4 28 L25.49 27.06 L25.97 25.72 L26.5 24.93 L27.55 23.98 L28.84 23.37 L30.24 23.16 L31.64 23.37 L32.93 23.98 L33.98 24.93 L33.7 25.59 L33.39 25.97 L32.46 26.8 L31.41 27.96 L31.11 28.14 L28.97 30.39 L27.66 31.6 Z"/><path d="M15.72 32.4 L15.72 10.84 L35.08 6.44 L35.08 24.03"/><path d="M27.28 31.83 L26.57 31.15 L26.27 30.76 L25.89 30.13 L25.55 29.21 L25.41 28.25 L25.46 27.27 L25.7 26.32 L26.13 25.44 L26.73 24.67 L27.48 24.03 L28.33 23.55 L29.27 23.26 L29.99 23.17 L30.49 23.17 L31.21 23.26 L31.69 23.38 L32.59 23.77 L33.39 24.33 L34.07 25.04"/></g><g data-part="mark"><path class="s ac" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z"/><path class="b" d="M35.08 28 A4.84 4.84 0 0 1 30.24 32.84 A4.84 4.84 0 0 1 25.4 28 A4.84 4.84 0 0 1 30.24 23.16 A4.84 4.84 0 0 1 35.08 28 Z"/><path class="i" d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56"/></g><path class="gap b" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/><g data-part="mark"><path class="i" d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M15.72 32.4 A4.84 4.84 0 0 1 10.88 37.24 A4.84 4.84 0 0 1 6.04 32.4 A4.84 4.84 0 0 1 10.88 27.56 A4.84 4.84 0 0 1 15.72 32.4 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M35.08 28 A4.84 4.84 0 0 1 30.24 32.84 A4.84 4.84 0 0 1 25.4 28 A4.84 4.84 0 0 1 30.24 23.16 A4.84 4.84 0 0 1 35.08 28 Z" fill="#12B8A6" stroke="#12B8A6"/><path d="M15.72 32.4 V10.84 l19.36 -4.4 v21.56" fill="none" stroke="#12B8A6"/></g><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M39.5 28.8 L43.8 33.1 L33.6 43.3 L28.6 44 L29.3 39 Z" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 6], amp: 8, cycles: 1, tone: "none", sfx: "music", part: "base"}, {verb: "ring", part: "mark", pivot: [42.5, 30.5], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
