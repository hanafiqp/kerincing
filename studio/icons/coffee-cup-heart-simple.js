// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "coffee-cup-heart-simple",
  label: "Coffee cup heart simple",
  group: "Everyday actions",
  story: "Cup clinks, heart beats",
  color: "#F26B3A",
  accent: "#FF5C93",
  body: "ceramic",
  size: 0.4,
  simple: "coffee-cup-heart",
  line: `<g data-part="base"><path class="s n" d="M22.96 36.14 L21.99 36.3 L21 36.36 L15.23 36.35 L13.76 36.14 L12.35 35.69 L11.04 35.01 L9.86 34.12 L8.84 33.05 L8.27 32.24 L7.59 30.93 L7.14 29.52 L6.98 28.55 L6.92 27.56 L6.92 16.12 L29.8 16.12 L29.8 25.07 L29.53 25.71 L29.02 25.91 L28.07 26.44 L27.17 27.05 L25.93 28.14 L24.59 29.9 L23.62 31.87 L23.31 32.92 L23.04 35.08 L23.05 35.62 Z"/><path d="M22.96 36.14 L21.99 36.3 L21 36.36 L15.47 36.36 L14.49 36.27 L13.76 36.14 L13.05 35.94 L12.35 35.69 L11.68 35.38 L11.04 35.01 L10.43 34.59 L9.86 34.12 L9.33 33.61 L8.84 33.05 L8.14 32.03 L7.59 30.93 L7.2 29.76 L6.98 28.55 L6.92 27.56 L6.92 16.12 L29.8 16.12 L29.8 25.32"/><path d="M29.8 19.64 L32.25 19.65 L32.99 19.74 L33.94 20.05 L34.38 20.27 L35 20.68 L35.55 21.19 L35.87 21.57 L36.15 21.99 L36.48 22.66 L36.71 23.37 L36.8 23.86 L36.84 24.36 L36.8 25.1"/><path d="M13.96 5.56 v4.4"/><path d="M22.76 5.56 v4.4"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 16.12 h22.88 v11.44 a8.8 8.8 0 0 1 -8.8 8.8 h-5.28 A8.8 8.8 0 0 1 6.92 27.56 Z"/><path class="i" d="M29.8 19.64 h2.2 a4.84 4.84 0 0 1 0 9.68 h-2.38"/><path class="i" d="M13.96 5.56 v4.4"/><path class="i" d="M22.76 5.56 v4.4"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 16.12 h22.88 v11.44 a8.8 8.8 0 0 1 -8.8 8.8 h-5.28 A8.8 8.8 0 0 1 6.92 27.56 Z" fill="#F26B3A" stroke="#F26B3A"/><path d="M29.8 19.64 h2.2 a4.84 4.84 0 0 1 0 9.68 h-2.38" fill="none" stroke="#F26B3A"/><path d="M13.96 5.56 v4.4" fill="none" stroke="#F26B3A"/><path d="M22.76 5.56 v4.4" fill="none" stroke="#F26B3A"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "clink", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
