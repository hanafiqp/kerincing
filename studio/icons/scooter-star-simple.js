// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "scooter-star-simple",
  label: "Scooter star simple",
  group: "Stock & transport actions",
  story: "Scooter buzzes, star twirls",
  color: "#5CCB8A",
  accent: "#FFC83D",
  body: "metal",
  size: 1,
  simple: "scooter-star",
  line: `<g data-part="base"><path class="s" d="M14.4 32.84 A4.84 4.84 0 0 1 9.56 37.68 A4.84 4.84 0 0 1 4.72 32.84 A4.84 4.84 0 0 1 9.56 28 A4.84 4.84 0 0 1 14.4 32.84 Z"/><path d="M22.76 6.88 L27.6 6.88 L31.01 25.05 M29.1 14.8 L29.19 16.75 L29.21 18.64 L29.14 20.44 L28.99 22.17 L28.77 23.8 L28.48 25.33 L28.12 26.74 L27.69 28.03 M22.27 32.84 L14.4 32.84 M3.84 25.8 L3.9 24.54 L4.08 23.35 L4.39 22.25 L4.9 21.04 L5.45 20.14 L6.11 19.34 L6.88 18.65 L7.75 18.07 L8.52 17.69 L9.35 17.4 L10.24 17.18 L11.19 17.04 L12.2 17 L19.24 17 L21.44 32.84"/></g><g data-part="mark"><path class="s ac" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M14.4 32.84 A4.84 4.84 0 0 1 9.56 37.68 A4.84 4.84 0 0 1 4.72 32.84 A4.84 4.84 0 0 1 9.56 28 A4.84 4.84 0 0 1 14.4 32.84 Z"/><path class="b" d="M37.72 32.84 A4.84 4.84 0 0 1 32.88 37.68 A4.84 4.84 0 0 1 28.04 32.84 A4.84 4.84 0 0 1 32.88 28 A4.84 4.84 0 0 1 37.72 32.84 Z"/><path class="i" d="M22.76 6.88 H27.6 L31.56 28"/><path class="i" d="M29.1 14.8 C29.8 24.92 27.16 32.84 22.76 32.84 H14.4"/><path class="i" d="M3.84 25.8 C3.84 20.52 6.92 17 12.2 17 H19.24 L21.44 32.84"/></g><path class="gap b" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/><g data-part="mark"><path class="i" d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M14.4 32.84 A4.84 4.84 0 0 1 9.56 37.68 A4.84 4.84 0 0 1 4.72 32.84 A4.84 4.84 0 0 1 9.56 28 A4.84 4.84 0 0 1 14.4 32.84 Z" fill="#5CCB8A" stroke="#5CCB8A"/><path d="M37.72 32.84 A4.84 4.84 0 0 1 32.88 37.68 A4.84 4.84 0 0 1 28.04 32.84 A4.84 4.84 0 0 1 32.88 28 A4.84 4.84 0 0 1 37.72 32.84 Z" fill="#5CCB8A" stroke="#5CCB8A"/><path d="M22.76 6.88 H27.6 L31.56 28" fill="none" stroke="#5CCB8A"/><path d="M29.1 14.8 C29.8 24.92 27.16 32.84 22.76 32.84 H14.4" fill="none" stroke="#5CCB8A"/><path d="M3.84 25.8 C3.84 20.52 6.92 17 12.2 17 H19.24 L21.44 32.84" fill="none" stroke="#5CCB8A"/></g><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.6 L39 33.7 L44.5 34.5 L40.5 38.4 L41.5 44 L36.5 41.3 L31.5 44 L32.5 38.4 L28.5 34.5 L34 33.7 Z" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-2.4, 0], hold: 50, sfx: "engine", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 700, sfx: "sparkle", delay: 150}],
};
