// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "hotel-building-heart-simple",
  label: "Hotel building heart simple",
  group: "Stays",
  story: "Lift dings, heart beats",
  color: "#8B5CF6",
  accent: "#FF5C93",
  body: "stone",
  size: 7,
  simple: "hotel-building-heart",
  line: `<g data-part="base"><path class="s n" d="M22.73 37.24 L6.92 37.24 L6.92 9.08 L7.04 8.17 L7.39 7.32 L7.95 6.59 L8.68 6.03 L9.53 5.68 L10.44 5.56 L32.02 5.59 L32.47 5.68 L33.32 6.03 L34.05 6.59 L34.61 7.32 L34.96 8.17 L35.08 9.08 L35.08 24.89 L33.57 24.85 L32.03 24.99 L30.48 25.31 L28.29 26.28 L26.98 27.22 L25.78 28.31 L24.34 30.28 L23.68 31.76 L23.15 34.12 L23.04 35.69 L23.15 36.48 Z"/><path d="M6.92 37.24 L6.93 8.84 L6.99 8.36 L7.12 7.9 L7.31 7.46 L7.56 7.05 L7.87 6.68 L8.22 6.35 L8.61 6.07 L9.04 5.85 L9.72 5.63 L10.44 5.56 L31.56 5.56 L32.04 5.59 L32.74 5.76 L33.18 5.95 L33.59 6.2 L34.13 6.68 L34.57 7.25 L34.79 7.68 L34.95 8.13 L35.07 8.84 L35.08 24.78 M3.4 37.24 L23.12 37.24"/><path d="M16.6 12.6 V23.16 M25.4 12.6 V23.16 M16.6 17.88 H25.4"/><path d="M17.48 37.24 L17.48 30.2 L24.28 30.2"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24"/><path class="i" d="M3.4 37.24 H38.6"/><path class="ko i" d="M16.6 12.6 V23.16"/><path class="ko i" d="M25.4 12.6 V23.16"/><path class="ko i" d="M16.6 17.88 H25.4"/><path class="ko i" d="M17.48 37.24 V30.2 H24.52 V37.24"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.92 37.24 V9.08 A3.52 3.52 0 0 1 10.44 5.56 H31.56 A3.52 3.52 0 0 1 35.08 9.08 V37.24" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M3.4 37.24 H38.6" fill="none" stroke="#8B5CF6"/><path d="M16.6 12.6 V23.16" fill="none" stroke="#fff"/><path d="M25.4 12.6 V23.16" fill="none" stroke="#fff"/><path d="M16.6 17.88 H25.4" fill="none" stroke="#fff"/><path d="M17.48 37.24 V30.2 H24.52 V37.24" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "press", depth: 1.4, sfx: "bike-bell", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
