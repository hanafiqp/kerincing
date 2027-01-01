// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "star-search-simple",
  label: "Star search simple",
  group: "Goals & flags",
  story: "Star twinkles, lens looks round",
  color: "#FFB931",
  accent: "#46C8FF",
  body: "glass",
  size: 0.6,
  simple: "star-search",
  line: `<g data-part="star"><path class="s n" d="M22.7 31.86 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 L21 4.68 L25.76 16.17 L38.16 17.15 L31.28 22.99 L30.26 23.3 L28.79 23.97 L26.17 25.87 L24.82 27.55 L23.91 28.89 L23.26 30.36 L22.95 31.38 Z"/><path d="M22.7 31.86 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 L21 4.68 L25.76 16.17 L38.16 17.15 L31.54 22.8"/></g><g data-part="mark"><path class="s ac" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="liq" d="M38.8 38.8 L43.5 43.5"/></g>`,
  glyph: `<g data-part="star"><path class="b" d="M21 4.68 L25.76 16.17 L38.16 17.15 L28.7 25.22 L31.6 37.31 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 Z"/></g><path class="gap b" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="gap i" d="M38.8 38.8 L43.5 43.5"/><g data-part="mark"><path class="i" d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z"/><path class="i" d="M38.8 38.8 L43.5 43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="star"><path d="M21 4.68 L25.76 16.17 L38.16 17.15 L28.7 25.22 L31.6 37.31 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 Z" fill="#FFB931" stroke="#FFB931"/></g><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M40.1 34.5 A5.6 5.6 0 0 1 34.5 40.1 A5.6 5.6 0 0 1 28.9 34.5 A5.6 5.6 0 0 1 34.5 28.9 A5.6 5.6 0 0 1 40.1 34.5 Z" fill="none" stroke="#46C8FF"/><path d="M38.8 38.8 L43.5 43.5" fill="none" stroke="#46C8FF"/></g></g></svg>`,
  parts: {star: null, mark: null},
  motion: [{verb: "ring", part: "star", pivot: [24, 25.6], amp: 10, cycles: 2, tone: "none", sfx: "sparkle"}, {verb: "slide", part: "mark", by: [-7, -5], hold: 160, sfx: "look", delay: 150}],
};
