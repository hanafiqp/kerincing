// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "megaphone-heart-simple",
  label: "Megaphone heart simple",
  group: "Tool actions",
  story: "Crowd listens, heart beats",
  color: "#FF5A5F",
  accent: "#FFC83D",
  body: "plastic",
  size: 0.7,
  simple: "megaphone-heart",
  line: `<g data-part="base"><path class="s n" d="M24.08 30.25 L14.84 25.36 L8.68 25.36 L7.71 25.27 L6.33 24.81 L5.12 23.98 L4.19 22.86 L3.76 21.99 L3.42 20.57 L3.49 19.11 L3.95 17.73 L4.78 16.52 L5.5 15.87 L6.77 15.16 L7.71 14.89 L8.68 14.8 L14.84 14.8 L29.8 6.88 L29.8 25.31 L29.64 25.64 L28.28 26.29 L27.57 26.84 L27.28 26.96 L26.19 28.01 L25.91 28.16 L25.14 29.11 L24.45 30.11 Z"/><path d="M24.08 30.25 L14.84 25.36 L8.19 25.34 L7.45 25.22 L6.75 24.99 L6.08 24.67 L5.46 24.26 L4.73 23.59 L4.42 23.2 L4.03 22.58 L3.81 22.13 L3.57 21.43 L3.47 20.94 L3.4 20.2 L3.41 19.71 L3.52 18.97 L3.81 18.03 L4.15 17.37 L4.42 16.96 L4.73 16.57 L5.27 16.05 L5.86 15.61 L6.52 15.26 L7.21 15.01 L7.94 14.85 L8.68 14.8 L14.84 14.8 L29.8 6.88 L29.8 25.31"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z"/><path class="i" d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68"/><path class="i" d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.68 14.8 H14.84 L29.8 6.88 V33.28 L14.84 25.36 H8.68 A5.28 5.28 0 0 1 8.68 14.8 Z" fill="#FF5A5F" stroke="#FF5A5F"/><path d="M9.56 25.36 L12.02 36.8 H19.68 L17.48 26.68" fill="none" stroke="#FF5A5F"/><path d="M35.96 15.24 C38.42 18.32 38.42 21.84 35.96 24.92" fill="none" stroke="#FF5A5F"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 6, cycles: 1, tone: "none", sfx: "brass", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
