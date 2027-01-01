// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bathtub-heart-simple",
  label: "Bathtub heart simple",
  group: "Room & key actions",
  story: "Water laps, heart beats",
  color: "#FF9F43",
  accent: "#FF5C93",
  body: "ceramic",
  size: 2.4,
  simple: "bathtub-heart",
  line: `<g data-part="base"><path class="s n" d="M35.52 24.75 L35.52 22.28 L6.48 22.28 L6.54 27.21 L6.71 28.17 L6.98 29.1 L7.6 30.42 L8.13 31.23 L8.76 31.98 L9.47 32.64 L10.25 33.22 L11.09 33.71 L11.98 34.1 L12.91 34.37 L13.87 34.54 L14.84 34.6 L22.72 34.6 L23.19 33.98 L23.63 31.87 L24.58 29.91 L25.89 28.18 L26.98 27.22 L28.15 26.38 L28.79 26.05 L30.78 25.28 L32.14 24.95 L33.52 24.87 L34.88 24.93 Z"/><path d="M3.84 22.28 L38.16 22.28 M6.48 22.28 L6.49 26.74 L6.61 27.72 L6.84 28.68 L7.09 29.38 L7.4 30.06 L8.05 31.11 L8.84 32.06 L9.77 32.88 L10.8 33.56 L11.7 33.99 L12.64 34.3 L13.85 34.54 L14.84 34.6 L22.97 34.6 M35.52 25 L35.52 22.28 M12.2 34.6 L10.88 38.12"/><path d="M9.12 22.28 V9.96 A5.06 5.06 0 0 1 19.24 9.96"/><circle class="pt" cx="19.24" cy="15.77" r="2.4"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M6.48 22.28 V26.24 A8.36 8.36 0 0 0 14.84 34.6 H27.16 A8.36 8.36 0 0 0 35.52 26.24 V22.28"/><path class="i" d="M12.2 34.6 L10.88 38.12"/><path class="i" d="M29.8 34.6 L31.12 38.12"/><path class="i" d="M9.12 22.28 V9.96 A5.06 5.06 0 0 1 19.24 9.96"/><path class="ko i" d="M3.84 22.28 H38.16"/><circle class="pt" cx="19.24" cy="15.77" r="2.4"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M6.48 22.28 V26.24 A8.36 8.36 0 0 0 14.84 34.6 H27.16 A8.36 8.36 0 0 0 35.52 26.24 V22.28" fill="#FF9F43" stroke="#FF9F43"/><path d="M12.2 34.6 L10.88 38.12" fill="none" stroke="#FF9F43"/><path d="M29.8 34.6 L31.12 38.12" fill="none" stroke="#FF9F43"/><path d="M9.12 22.28 V9.96 A5.06 5.06 0 0 1 19.24 9.96" fill="none" stroke="#FF9F43"/><path d="M3.84 22.28 H38.16" fill="none" stroke="#fff"/><circle cx="19.24" cy="15.77" r="2.4" fill="#FF9F43"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "ring", pivot: [24, 42], amp: 4, cycles: 1, tone: "none", sfx: "bubble", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
