// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "star-user-simple",
  label: "Star user simple",
  group: "Goals & flags",
  story: "Swings",
  color: "#FFB931",
  accent: "#20C997",
  body: "glass",
  size: 0.6,
  simple: "star-user",
  line: `<g data-part="star"><path class="s n" d="M26.09 33.94 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 L21 4.68 L25.76 16.17 L38.16 17.15 L31.35 22.96 L30.41 23.59 L29.55 24.29 L28.76 25.06 L27.79 26.37 L27.02 27.76 L26.37 29.7 L26.11 32.13 L26.24 33.53 Z"/><path d="M26.3 34.06 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 L21 4.68 L25.76 16.17 L38.16 17.15 L31.35 22.96"/></g><g data-part="mark"><path class="s ac" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="liq" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  glyph: `<g data-part="star"><path class="b" d="M21 4.68 L25.76 16.17 L38.16 17.15 L28.7 25.22 L31.6 37.31 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 Z"/></g><path class="gap b" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="gap i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/><g data-part="mark"><path class="i" d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z"/><path class="i" d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="star"><path d="M21 4.68 L25.76 16.17 L38.16 17.15 L28.7 25.22 L31.6 37.31 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 Z" fill="#FFB931" stroke="#FFB931"/></g><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.5 32 A4 4 0 0 1 36.5 36 A4 4 0 0 1 32.5 32 A4 4 0 0 1 36.5 28 A4 4 0 0 1 40.5 32 Z" fill="none" stroke="#20C997"/><path d="M29 43.5 C29.6 40.4 32.6 39 36.5 39 S43.4 40.4 44 43.5" fill="none" stroke="#20C997"/></g></g></svg>`,
  parts: {star: null, mark: null},
  motion: [{verb: "ring", part: "star", pivot: [24, 25.6], amp: 10, cycles: 2, tone: "none", sfx: "sparkle"}],
};
