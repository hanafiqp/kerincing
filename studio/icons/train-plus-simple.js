// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "train-plus-simple",
  label: "Train plus simple",
  group: "Rides",
  story: "Train pulls in, plus spins in",
  color: "#2DB36F",
  accent: "#5B7CFF",
  body: "metal",
  size: 5,
  simple: "train-plus",
  line: `<g data-part="base"><path class="s n" d="M24.2 32.84 L14.84 32.84 L13.4 32.67 L12.04 32.17 L11.22 31.66 L10.16 30.68 L9.35 29.48 L8.85 28.12 L8.68 26.68 L8.68 10.84 L8.76 9.88 L8.98 8.94 L9.35 8.04 L10.16 6.84 L10.84 6.16 L12.04 5.35 L12.94 4.98 L13.88 4.76 L14.84 4.68 L27.16 4.68 L28.6 4.85 L29.96 5.35 L31.16 6.16 L31.84 6.84 L32.41 7.62 L33.02 8.94 L33.3 10.36 L33.32 23.71 L32.9 24.22 L32.04 24.93 L31.31 25.79 L30.75 26.77 L30.51 27.27 L30.26 28.43 L30.15 30.12 L28.46 30.22 L27.88 30.33 L26.8 30.71 L26.3 30.97 L25.42 31.63 L24.58 32.41 Z"/><path d="M24.2 32.84 L14.84 32.84 L13.61 32.72 L12.43 32.35 L11.76 32.01 L11.14 31.6 L10.23 30.76 L9.77 30.18 L9.39 29.54 L9.08 28.86 L8.86 28.15 L8.68 26.93 L8.68 10.59 L8.8 9.61 L9.17 8.43 L9.77 7.34 L10.4 6.57 L11.34 5.77 L12.2 5.27 L13.37 4.86 L14.59 4.68 L27.66 4.7 L28.39 4.8 L29.34 5.08 L30.02 5.39 L30.86 5.92 L31.77 6.76 L32.49 7.76 L33 8.89 L33.28 10.1 L33.32 10.84 L33.32 23.71"/><circle class="pt" cx="15.72" cy="26.24" r="2.4"/><circle class="pt" cx="26.28" cy="26.24" r="2.4"/><path d="M8.68 19.2 h24.64"/><path d="M13.52 32.84 L10 38.12"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14.84 4.68 H27.16 A6.16 6.16 0 0 1 33.32 10.84 V26.68 A6.16 6.16 0 0 1 27.16 32.84 H14.84 A6.16 6.16 0 0 1 8.68 26.68 V10.84 A6.16 6.16 0 0 1 14.84 4.68 Z"/><path class="i" d="M13.52 32.84 l-3.52 5.28"/><path class="i" d="M28.48 32.84 l3.52 5.28"/><circle class="ko pt" cx="15.72" cy="26.24" r="2.4"/><circle class="ko pt" cx="26.28" cy="26.24" r="2.4"/><path class="ko i" d="M8.68 19.2 h24.64"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14.84 4.68 H27.16 A6.16 6.16 0 0 1 33.32 10.84 V26.68 A6.16 6.16 0 0 1 27.16 32.84 H14.84 A6.16 6.16 0 0 1 8.68 26.68 V10.84 A6.16 6.16 0 0 1 14.84 4.68 Z" fill="#2DB36F" stroke="#2DB36F"/><path d="M13.52 32.84 l-3.52 5.28" fill="none" stroke="#2DB36F"/><path d="M28.48 32.84 l3.52 5.28" fill="none" stroke="#2DB36F"/><circle cx="15.72" cy="26.24" r="2.4" fill="#fff"/><circle cx="26.28" cy="26.24" r="2.4" fill="#fff"/><path d="M8.68 19.2 h24.64" fill="none" stroke="#fff"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -1.8], hold: 50, sfx: "train", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
