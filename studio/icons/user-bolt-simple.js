// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "user-bolt-simple",
  label: "User bolt simple",
  group: "User roles",
  story: "Head turns, bolt zaps",
  color: "#12B5CB",
  accent: "#FFC83D",
  body: "creature",
  size: 0.8,
  simple: "user-bolt",
  line: `<path class="s n" d="M27.5 42 L4.5 42 L4.56 40.59 L4.74 39.25 L5.05 37.98 L5.62 36.4 L6.18 35.3 L6.84 34.28 L7.61 33.33 L8.78 32.19 L9.76 31.44 L10.84 30.76 L12 30.17 L13.66 29.52 L15.47 29.02 L16.9 28.76 L19.97 28.51 L22.08 28.55 L24.58 28.84 L26.45 29.25 L28.6 29.99 L28.52 30.57 L28.15 30.92 L26.92 32.55 L26.18 33.4 L25.72 34.4 L25.36 35.45 L25.21 37.12 L25.51 38.76 L26.23 40.26 L26.92 41.13 L27.33 41.5 Z"/><g data-part="head"><path class="s" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path d="M4.5 42 L4.61 40.12 L4.94 38.36 L5.48 36.74 L5.82 35.98 L6.32 35.07 L7.26 33.73 L7.81 33.12 L8.54 32.4 L9.86 31.37 L10.58 30.91 L11.53 30.39 L12.54 29.94 L13.39 29.61 L14.5 29.27 L15.42 29.03 L17.62 28.66 L19.96 28.51 L22.36 28.57 L24.62 28.84 L26.73 29.33 L27.61 29.61 L28.67 30.02"/><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<path class="b" d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z"/><g data-part="head"><path class="b" d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 42 C4.5 33.5 11 28.5 20.5 28.5 S36.5 33.5 36.5 42 Z" fill="#12B5CB" stroke="#12B5CB"/><g data-part="head"><path d="M28.5 13.5 A8 8 0 0 1 20.5 21.5 A8 8 0 0 1 12.5 13.5 A8 8 0 0 1 20.5 5.5 A8 8 0 0 1 28.5 13.5 Z" fill="#12B5CB" stroke="#12B5CB"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {head: null, mark: null},
  motion: [{verb: "ring", part: "head", pivot: [20.5, 23], amp: 9, cycles: 1, tone: "none", sfx: "rustle"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
