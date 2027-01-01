// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "megaphone-check-simple",
  label: "Megaphone check simple",
  group: "Calls & robots",
  story: "Horn squawks, check lands",
  color: "#FF5A5F",
  accent: "#2FC274",
  body: "plastic",
  size: 0.9,
  simple: "megaphone-check",
  line: `<g data-part="base"><path class="s n" d="M26.28 31.42 L14.84 25.36 L8.19 25.34 L7.24 25.16 L6.33 24.81 L5.5 24.29 L4.78 23.64 L3.95 22.43 L3.6 21.52 L3.42 20.57 L3.49 19.11 L3.76 18.17 L4.47 16.9 L5.5 15.87 L6.33 15.35 L7.24 15 L8.19 14.82 L14.84 14.8 L29.8 6.88 L29.8 30.29 L29.74 30.66 L29.52 30.61 L28.26 30.74 L26.9 31.17 L26.6 31.29 L26.54 31.41 Z"/><path d="M26.28 31.42 L14.84 25.36 L8.43 25.35 L7.94 25.31 L7.21 25.15 L6.29 24.79 L5.46 24.26 L4.9 23.77 L4.42 23.2 L4.03 22.58 L3.72 21.9 L3.47 20.94 L3.4 20.2 L3.47 19.22 L3.64 18.5 L3.92 17.81 L4.28 17.16 L4.57 16.76 L5.08 16.22 L5.46 15.9 L5.86 15.61 L6.52 15.26 L7.45 14.94 L8.43 14.81 L14.84 14.8 L29.8 6.88 L29.8 30.54"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z"/><path class="i" d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path class="i" d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z" fill="#FF5A5F" stroke="#FF5A5F"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68" fill="none" stroke="#FF5A5F"/><path d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92" fill="none" stroke="#FF5A5F"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [14, 32], amp: 6, cycles: 1, tone: "none", sfx: "brass", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
