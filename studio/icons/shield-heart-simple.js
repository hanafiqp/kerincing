// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "shield-heart-simple",
  label: "Shield heart simple",
  group: "Money actions",
  story: "Shield takes a hit, heart beats",
  color: "#6C8CFF",
  body: "metal",
  size: 1.5,
  simple: "shield-heart",
  line: `<g data-part="shield"><path class="s n" d="M23.08 37.49 L21.79 38.13 L20 38.88 L17.34 37.71 L15.68 36.78 L14.5 36.01 L12.32 34.29 L10.42 32.32 L8.82 30.12 L7.74 28.12 L7.05 26.42 L6.54 24.62 L6.2 22.73 L6.05 20.25 L6.05 9.45 L20 4.32 L33.95 9.45 L33.94 20.76 L33.8 22.73 L33.46 24.62 L32.82 24.95 L32.08 24.97 L30.68 25.33 L28.63 26.17 L27.32 26.92 L25.66 28.45 L24.34 30.29 L23.72 31.67 L23.13 33.83 L23.13 36.77 Z"/><path d="M23.08 37.49 L21.57 38.23 L20 38.88 L18.43 38.23 L17.13 37.6 L15.68 36.78 L14.5 36.01 L13.38 35.18 L12.32 34.29 L11.18 33.17 L10.27 32.15 L9.44 31.07 L8.7 29.93 L7.74 28.12 L7.05 26.42 L6.54 24.62 L6.2 22.73 L6.09 21.51 L6.05 20.5 L6.05 9.45 L20 4.32 L33.95 9.45 L33.94 21.01 L33.8 22.73 L33.46 24.62"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="shield"><path class="b" d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="shield"><path d="M20 4.32 L33.95 9.45 V20.25 C33.95 29.25 28.1 35.82 20 38.88 C11.9 35.82 6.05 29.25 6.05 20.25 V9.45 Z" fill="#6C8CFF" stroke="#6C8CFF"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#6C8CFF"/></g></g></svg>`,
  parts: {shield: null, mark: null},
  motion: [{verb: "press", part: "shield", depth: 2, sfx: "clink"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
