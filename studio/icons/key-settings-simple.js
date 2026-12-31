// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "key-settings-simple",
  label: "Key settings simple",
  group: "Locks & keys",
  story: "Key jingles, gear turns",
  color: "#F97316",
  accent: "#B98CFF",
  body: "metal",
  size: 0.4,
  simple: "key-settings",
  line: `<g data-part="mark"><path class="s ac" d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z"/></g><g data-part="base"><path d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z"/><path d="M19.24 22.98 L36.84 5.56 M29.36 13.04 L35.08 18.76"/></g>`,
  glyph: `<g data-part="mark"><path class="b" d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z"/></g><g data-part="base"><path class="i" d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z"/><path class="i" d="M19.24 22.98 L36.84 5.56"/><path class="i" d="M29.36 13.04 L35.08 18.76"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="mark"><path d="M34.69 30.57 L34.8 27.76 L38.2 27.76 L38.31 30.57 L40.73 31.97 L43.22 30.66 L44.92 33.6 L42.54 35.11 L42.54 37.89 L44.92 39.4 L43.22 42.34 L40.73 41.03 L38.31 42.43 L38.2 45.24 L34.8 45.24 L34.69 42.43 L32.27 41.03 L29.78 42.34 L28.08 39.4 L30.46 37.89 L30.46 35.11 L28.08 33.6 L29.78 30.66 L32.27 31.97 Z" fill="#B98CFF" stroke="#B98CFF"/></g><g data-part="base"><path d="M21.44 28.88 A8.36 8.36 0 0 1 13.08 37.24 A8.36 8.36 0 0 1 4.72 28.88 A8.36 8.36 0 0 1 13.08 20.52 A8.36 8.36 0 0 1 21.44 28.88 Z" fill="none" stroke="#F97316"/><path d="M19.24 22.98 L36.84 5.56" fill="none" stroke="#F97316"/><path d="M29.36 13.04 L35.08 18.76" fill="none" stroke="#F97316"/></g></g></svg>`,
  parts: {mark: null, base: null},
  motion: [{verb: "ring", pivot: [10, 24], amp: 8, cycles: 1, tone: "none", sfx: "jingle", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 900, sfx: "cog", delay: 150}],
};
