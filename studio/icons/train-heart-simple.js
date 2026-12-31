// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "train-heart-simple",
  label: "Train heart simple",
  group: "Rides",
  story: "Train pulls in, heart beats",
  color: "#2DB36F",
  accent: "#FF5C93",
  body: "metal",
  size: 5,
  simple: "train-heart",
  line: `<g data-part="base"><path class="s n" d="M23.22 32.84 L14.84 32.84 L13.4 32.67 L12.04 32.17 L11.22 31.66 L10.16 30.68 L9.35 29.48 L8.85 28.12 L8.68 26.68 L8.68 10.84 L8.76 9.88 L8.98 8.94 L9.59 7.62 L10.48 6.48 L11.62 5.59 L12.48 5.15 L13.4 4.85 L14.84 4.68 L27.16 4.68 L28.12 4.76 L29.06 4.98 L30.38 5.59 L31.52 6.48 L32.41 7.62 L33.02 8.94 L33.3 10.36 L33.32 24.7 L32.84 24.94 L31.26 25.18 L29.68 25.62 L28.2 26.35 L27.27 26.96 L25.64 28.48 L24.95 29.36 L24.34 30.29 L23.65 31.82 L23.52 32.37 Z"/><path d="M23.22 32.84 L14.84 32.84 L14.1 32.8 L13.37 32.66 L12.2 32.25 L11.55 31.89 L10.94 31.45 L10.4 30.95 L9.92 30.38 L9.27 29.32 L8.86 28.15 L8.68 26.93 L8.7 10.34 L8.92 9.13 L9.39 7.98 L10.07 6.94 L10.94 6.07 L11.98 5.39 L12.89 5 L13.85 4.76 L14.84 4.68 L27.66 4.7 L28.63 4.86 L29.57 5.17 L30.24 5.51 L31.06 6.07 L31.93 6.94 L32.61 7.98 L33.08 9.13 L33.28 10.1 L33.32 10.84 L33.32 24.7"/><circle class="pt" cx="15.72" cy="26.24" r="2.4"/><circle class="pt" cx="26.28" cy="26.24" r="2.4"/><path d="M8.68 19.2 h24.64"/><path d="M13.52 32.84 L10 38.12"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14.84 4.68 H27.16 A6.16 6.16 0 0 1 33.32 10.84 V26.68 A6.16 6.16 0 0 1 27.16 32.84 H14.84 A6.16 6.16 0 0 1 8.68 26.68 V10.84 A6.16 6.16 0 0 1 14.84 4.68 Z"/><path class="i" d="M13.52 32.84 l-3.52 5.28"/><path class="i" d="M28.48 32.84 l3.52 5.28"/><circle class="ko pt" cx="15.72" cy="26.24" r="2.4"/><circle class="ko pt" cx="26.28" cy="26.24" r="2.4"/><path class="ko i" d="M8.68 19.2 h24.64"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14.84 4.68 H27.16 A6.16 6.16 0 0 1 33.32 10.84 V26.68 A6.16 6.16 0 0 1 27.16 32.84 H14.84 A6.16 6.16 0 0 1 8.68 26.68 V10.84 A6.16 6.16 0 0 1 14.84 4.68 Z" fill="#2DB36F" stroke="#2DB36F"/><path d="M13.52 32.84 l-3.52 5.28" fill="none" stroke="#2DB36F"/><path d="M28.48 32.84 l3.52 5.28" fill="none" stroke="#2DB36F"/><circle cx="15.72" cy="26.24" r="2.4" fill="#fff"/><circle cx="26.28" cy="26.24" r="2.4" fill="#fff"/><path d="M8.68 19.2 h24.64" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -1.8], hold: 50, sfx: "train", part: "base"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
