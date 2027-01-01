// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "megaphone-bolt-simple",
  label: "Megaphone bolt simple",
  group: "Calls & robots",
  story: "Horn squawks, bolt zaps",
  color: "#FF5A5F",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.9,
  simple: "megaphone-bolt",
  line: `<g data-part="base"><path class="s n" d="M27.16 31.88 L14.84 25.36 L8.19 25.34 L7.24 25.16 L6.33 24.81 L5.12 23.98 L4.19 22.86 L3.6 21.52 L3.42 20.57 L3.42 19.59 L3.76 18.17 L4.47 16.9 L5.5 15.87 L6.33 15.35 L7.24 15 L8.19 14.82 L14.84 14.8 L29.8 6.88 L29.8 28.8 L29.68 29.15 L29.34 29.48 L29.3 29.66 L28.3 30.88 L28.13 30.95 L27.47 31.86 Z"/><path d="M27.16 31.88 L14.84 25.36 L8.19 25.34 L7.45 25.22 L6.75 24.99 L6.08 24.67 L5.66 24.41 L5.27 24.11 L4.73 23.59 L4.15 22.79 L3.72 21.9 L3.52 21.19 L3.44 20.7 L3.41 19.71 L3.52 18.97 L3.64 18.5 L3.92 17.81 L4.15 17.37 L4.73 16.57 L5.27 16.05 L6.08 15.49 L6.98 15.08 L7.7 14.89 L8.68 14.8 L14.84 14.8 L29.8 6.88 L29.8 28.8"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path d="M35.96 15.24 L36.41 15.85 L36.91 16.67 L37.3 17.51 L37.58 18.36 L37.72 19.01 L37.8 19.86 L37.77 20.73 L37.63 21.58"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z"/><path class="i" d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path class="i" d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z" fill="#FF5A5F" stroke="#FF5A5F"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68" fill="none" stroke="#FF5A5F"/><path d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92" fill="none" stroke="#FF5A5F"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [14, 32], amp: 6, cycles: 1, tone: "none", sfx: "brass", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
