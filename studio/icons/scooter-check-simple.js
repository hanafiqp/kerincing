// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "scooter-check-simple",
  label: "Scooter check simple",
  group: "Stock & transport actions",
  story: "Scooter buzzes, check lands",
  color: "#5CCB8A",
  accent: "#FFC83D",
  body: "metal",
  size: 1,
  simple: "scooter-check",
  line: `<g data-part="base"><path class="s" d="M14.4 32.84 A4.84 4.84 0 0 1 9.56 37.68 A4.84 4.84 0 0 1 4.72 32.84 A4.84 4.84 0 0 1 9.56 28 A4.84 4.84 0 0 1 14.4 32.84 Z"/><path class="s n" d="M28.61 30.56 L29.46 29.42 L30.6 28.57 L31.94 28.09 L33.35 28.02 L34.73 28.37 L35.57 28.82 L36.3 29.42 L36.1 30.36 L34.27 32.5 L34.12 32.58 L33.17 31.76 L32.21 31.22 L30.75 30.76 L29.24 30.63 Z"/><path d="M28.65 30.49 L29.05 29.88 L29.37 29.51 L30.12 28.87 L30.75 28.49 L31.2 28.3 L31.67 28.15 L32.39 28.02 L32.88 28 L33.61 28.06 L34.09 28.15 L34.79 28.39 L35.44 28.73 L35.84 29.01 L36.55 29.69"/><path d="M22.76 6.88 H27.6 L31.56 28 M29.1 14.8 C29.8 24.92 27.16 32.84 22.76 32.84 H14.4 M3.84 25.8 C3.84 20.52 6.92 17 12.2 17 H19.24 L21.44 32.84"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14.4 32.84 A4.84 4.84 0 0 1 9.56 37.68 A4.84 4.84 0 0 1 4.72 32.84 A4.84 4.84 0 0 1 9.56 28 A4.84 4.84 0 0 1 14.4 32.84 Z"/><path class="b" d="M37.72 32.84 A4.84 4.84 0 0 1 32.88 37.68 A4.84 4.84 0 0 1 28.04 32.84 A4.84 4.84 0 0 1 32.88 28 A4.84 4.84 0 0 1 37.72 32.84 Z"/><path class="i" d="M22.76 6.88 H27.6 L31.56 28"/><path class="i" d="M29.1 14.8 C29.8 24.92 27.16 32.84 22.76 32.84 H14.4"/><path class="i" d="M3.84 25.8 C3.84 20.52 6.92 17 12.2 17 H19.24 L21.44 32.84"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14.4 32.84 A4.84 4.84 0 0 1 9.56 37.68 A4.84 4.84 0 0 1 4.72 32.84 A4.84 4.84 0 0 1 9.56 28 A4.84 4.84 0 0 1 14.4 32.84 Z" fill="#5CCB8A" stroke="#5CCB8A"/><path d="M37.72 32.84 A4.84 4.84 0 0 1 32.88 37.68 A4.84 4.84 0 0 1 28.04 32.84 A4.84 4.84 0 0 1 32.88 28 A4.84 4.84 0 0 1 37.72 32.84 Z" fill="#5CCB8A" stroke="#5CCB8A"/><path d="M22.76 6.88 H27.6 L31.56 28" fill="none" stroke="#5CCB8A"/><path d="M29.1 14.8 C29.8 24.92 27.16 32.84 22.76 32.84 H14.4" fill="none" stroke="#5CCB8A"/><path d="M3.84 25.8 C3.84 20.52 6.92 17 12.2 17 H19.24 L21.44 32.84" fill="none" stroke="#5CCB8A"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-2.4, 0], hold: 50, sfx: "engine", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
