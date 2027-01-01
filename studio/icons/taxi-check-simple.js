// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "taxi-check-simple",
  label: "Taxi check simple",
  group: "Stock & transport actions",
  story: "Taxi honks, check lands",
  color: "#FFC21A",
  accent: "#2FC274",
  body: "metal",
  size: 2,
  simple: "taxi-check",
  line: `<g data-part="base"><path class="s n" d="M23.97 33.72 L5.16 33.72 L5.18 23.95 L5.46 22.58 L6.06 21.54 L6.64 21.05 L7.36 20.71 L8.68 20.52 L33.32 20.52 L34.24 20.61 L34.64 20.71 L35.36 21.05 L35.94 21.54 L36.38 22.2 L36.77 23.46 L36.84 24.48 L36.84 29.34 L36.44 29.95 L34.8 31.94 L34.17 32.55 L32.8 31.53 L31.25 30.85 L29.74 30.66 L28.95 30.66 L27.48 30.99 L26.74 31.25 L25.46 32.05 L24.43 33.12 Z"/><path d="M14.84 10.84 V4.68 H27.16 V10.84"/><path d="M23.87 33.72 L5.16 33.72 L5.16 24.48 L5.24 23.42 L5.48 22.52 L5.66 22.13 L6 21.62 L6.58 21.09 L7.31 20.73 L7.96 20.57 L8.68 20.52 L33.32 20.52 L33.81 20.54 L34.48 20.66 L35.25 20.98 L35.87 21.47 L36.34 22.13 L36.66 22.95 L36.79 23.67 L36.83 24.2 L36.84 29.22 M8.68 20.52 L11.67 12.95 L11.89 12.53 L12.16 12.14 L12.48 11.8 L13.04 11.37 L13.46 11.14 L13.91 10.98 L14.37 10.88 L14.84 10.84 L27.16 10.84 L27.63 10.88 L28.09 10.98 L28.75 11.25 L29.15 11.5 L29.52 11.8 L29.84 12.14 L30.23 12.74 L33.32 20.52 M9.56 33.72 L9.56 38.12"/><circle class="pt" cx="12.2" cy="27.12" r="2.6"/><circle class="pt" cx="29.8" cy="27.12" r="2.6"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M5.16 33.72 V24.48 C5.16 21.93 6.39 20.52 8.68 20.52 H33.32 C35.61 20.52 36.84 21.93 36.84 24.48 V33.72 Z"/><path class="i" d="M14.84 10.84 V4.68 H27.16 V10.84"/><path class="i" d="M8.68 20.52 L11.67 12.95 A3.52 3.52 0 0 1 14.84 10.84 H27.16 A3.52 3.52 0 0 1 30.33 12.95 L33.32 20.52"/><path class="i" d="M9.56 33.72 V38.12"/><path class="i" d="M32.44 33.72 V38.12"/><circle class="ko pt" cx="12.2" cy="27.12" r="2.6"/><circle class="ko pt" cx="29.8" cy="27.12" r="2.6"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M5.16 33.72 V24.48 C5.16 21.93 6.39 20.52 8.68 20.52 H33.32 C35.61 20.52 36.84 21.93 36.84 24.48 V33.72 Z" fill="#FFC21A" stroke="#FFC21A"/><path d="M14.84 10.84 V4.68 H27.16 V10.84" fill="none" stroke="#FFC21A"/><path d="M8.68 20.52 L11.67 12.95 A3.52 3.52 0 0 1 14.84 10.84 H27.16 A3.52 3.52 0 0 1 30.33 12.95 L33.32 20.52" fill="none" stroke="#FFC21A"/><path d="M9.56 33.72 V38.12" fill="none" stroke="#FFC21A"/><path d="M32.44 33.72 V38.12" fill="none" stroke="#FFC21A"/><circle cx="12.2" cy="27.12" r="2.6" fill="#fff"/><circle cx="29.8" cy="27.12" r="2.6" fill="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-2.4, 0], hold: 50, sfx: "horn", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
