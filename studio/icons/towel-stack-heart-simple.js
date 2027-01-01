// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "towel-stack-heart-simple",
  label: "Towel stack heart simple",
  group: "Laundry & cleaning actions",
  story: "Towels settle, heart beats",
  color: "#F06595",
  accent: "#FFC83D",
  body: "cloth",
  size: 0.6,
  simple: "towel-stack-heart",
  line: `<g data-part="base"><path class="s n" d="M22.74 36.36 L10.82 36.34 L9.83 36.21 L8.87 35.95 L7.51 35.32 L6.3 34.43 L5.3 33.32 L4.53 32.03 L4.18 31.1 L3.88 29.63 L3.84 28.63 L4.04 27.15 L4.34 26.19 L4.76 25.29 L5.3 24.44 L5.94 23.68 L6.68 23.01 L7.51 22.44 L8.4 21.99 L9.34 21.67 L10.32 21.47 L11.32 21.4 L30.68 21.4 L31.68 21.47 L32.66 21.67 L34.05 22.2 L34.91 22.71 L35.7 23.33 L36.39 24.05 L36.98 24.86 L36.22 25.23 L34.66 24.95 L33.86 24.89 L33.04 24.88 L31.41 25.12 L29.78 25.57 L29.01 25.91 L28.26 26.31 L26.88 27.32 L25.62 28.49 L25.09 29.17 L24.6 29.88 L23.84 31.42 L23.37 33.06 L23.21 33.89 L23.06 35.56 Z"/><path class="s" d="M11.32 21.4 A7.48 7.48 0 0 1 11.32 6.44 H30.68 A7.48 7.48 0 0 1 30.68 21.4 Z"/><path d="M30.68 21.4 L31.68 21.47 L32.66 21.67 L33.6 21.99 L34.49 22.44 L35.32 23.01 L35.88 23.5 L36.55 24.24 L37.12 25.07 M22.99 36.36 L11.32 36.36 L10.08 36.26 L9.34 36.09 L8.63 35.86 L7.51 35.32 L6.49 34.59 L5.94 34.08 L5.45 33.52 L4.88 32.69 L4.43 31.8 L4.11 30.86 L3.88 29.63 L3.84 28.63 L3.94 27.64 L4.18 26.66 L4.53 25.73 L5.02 24.86 L5.61 24.05 L6.3 23.33 L7.3 22.58 L8.17 22.09 L9.1 21.74 L10.32 21.47 L11.32 21.4 M15.72 28.88 L25.22 28.88"/><path d="M15.72 13.92 H37.72"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M30.68 21.4 A7.48 7.48 0 0 1 30.68 36.36 H11.32 A7.48 7.48 0 0 1 11.32 21.4"/><path class="b" d="M11.32 21.4 A7.48 7.48 0 0 1 11.32 6.44 H30.68 A7.48 7.48 0 0 1 30.68 21.4 Z"/><path class="ko i" d="M15.72 28.88 H37.72"/><path class="ko i" d="M15.72 13.92 H37.72"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M30.68 21.4 A7.48 7.48 0 0 1 30.68 36.36 H11.32 A7.48 7.48 0 0 1 11.32 21.4" fill="#F06595" stroke="#F06595"/><path d="M11.32 21.4 A7.48 7.48 0 0 1 11.32 6.44 H30.68 A7.48 7.48 0 0 1 30.68 21.4 Z" fill="#F06595" stroke="#F06595"/><path d="M15.72 28.88 H37.72" fill="none" stroke="#fff"/><path d="M15.72 13.92 H37.72" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 2], hold: 50, sfx: "flap", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
