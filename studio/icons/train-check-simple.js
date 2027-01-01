// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "train-check-simple",
  label: "Train check simple",
  group: "Rides",
  story: "Train pulls in, check lands",
  color: "#2DB36F",
  accent: "#FFC83D",
  body: "metal",
  size: 5,
  simple: "train-check",
  line: `<g data-part="base"><path class="s n" d="M24.2 32.84 L14.84 32.84 L13.4 32.67 L12.04 32.17 L10.84 31.36 L9.86 30.3 L9.15 29.04 L8.76 27.64 L8.68 26.68 L8.68 10.84 L8.76 9.88 L8.98 8.94 L9.35 8.04 L9.86 7.22 L10.48 6.48 L11.22 5.86 L12.04 5.35 L13.4 4.85 L14.84 4.68 L27.16 4.68 L28.12 4.76 L29.52 5.15 L30.38 5.59 L31.16 6.16 L32.14 7.22 L32.85 8.48 L33.15 9.4 L33.32 10.84 L33.32 26.68 L33.24 27.64 L33.02 28.58 L32.41 29.9 L31.59 30.95 L30.9 30.76 L29.52 30.61 L28.84 30.64 L27.83 30.82 L26.6 31.31 L25.77 31.84 L24.78 32.71 Z"/><path d="M24.45 32.84 L14.84 32.84 L14.1 32.8 L13.37 32.66 L12.66 32.44 L11.98 32.13 L11.34 31.75 L10.76 31.29 L10.23 30.76 L9.77 30.18 L9.39 29.54 L9.08 28.86 L8.76 27.67 L8.68 26.68 L8.68 10.84 L8.76 9.85 L9 8.89 L9.27 8.2 L9.77 7.34 L10.4 6.57 L11.14 5.92 L11.76 5.51 L12.43 5.17 L13.37 4.86 L14.1 4.72 L14.84 4.68 L27.16 4.68 L27.9 4.72 L29.11 5 L30.24 5.51 L30.86 5.92 L31.43 6.4 L32.23 7.34 L32.61 7.98 L33 8.89 L33.2 9.61 L33.32 10.59 L33.32 26.93 L33.2 27.91 L32.83 29.09 L32.23 30.18 L31.6 30.95"/><circle class="pt" cx="15.72" cy="26.24" r="2.4"/><circle class="pt" cx="26.28" cy="26.24" r="2.4"/><path d="M8.68 19.2 h24.64"/><path d="M13.52 32.84 L10 38.12"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14.84 4.68 H27.16 A6.16 6.16 0 0 1 33.32 10.84 V26.68 A6.16 6.16 0 0 1 27.16 32.84 H14.84 A6.16 6.16 0 0 1 8.68 26.68 V10.84 A6.16 6.16 0 0 1 14.84 4.68 Z"/><path class="i" d="M13.52 32.84 l-3.52 5.28"/><path class="i" d="M28.48 32.84 l3.52 5.28"/><circle class="ko pt" cx="15.72" cy="26.24" r="2.4"/><circle class="ko pt" cx="26.28" cy="26.24" r="2.4"/><path class="ko i" d="M8.68 19.2 h24.64"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14.84 4.68 H27.16 A6.16 6.16 0 0 1 33.32 10.84 V26.68 A6.16 6.16 0 0 1 27.16 32.84 H14.84 A6.16 6.16 0 0 1 8.68 26.68 V10.84 A6.16 6.16 0 0 1 14.84 4.68 Z" fill="#2DB36F" stroke="#2DB36F"/><path d="M13.52 32.84 l-3.52 5.28" fill="none" stroke="#2DB36F"/><path d="M28.48 32.84 l3.52 5.28" fill="none" stroke="#2DB36F"/><circle cx="15.72" cy="26.24" r="2.4" fill="#fff"/><circle cx="26.28" cy="26.24" r="2.4" fill="#fff"/><path d="M8.68 19.2 h24.64" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -1.8], hold: 50, sfx: "train", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
