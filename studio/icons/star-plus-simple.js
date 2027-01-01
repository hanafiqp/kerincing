// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "star-plus-simple",
  label: "Star plus simple",
  group: "Interface",
  story: "Star twinkles, plus spins in",
  color: "#FFB931",
  accent: "#5B7CFF",
  body: "glass",
  size: 0.6,
  simple: "star-plus",
  line: `<g data-part="star"><path class="s n" d="M23.97 32.64 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 L21 4.68 L25.76 16.17 L38.16 17.15 L28.7 25.22 L29.86 30.06 L29.71 30.15 L28.35 30.21 L27.59 30.4 L26.64 30.78 L25.78 31.33 L24.53 32.56 Z"/><path d="M24.18 32.77 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 L21 4.68 L25.76 16.17 L38.16 17.15 L28.7 25.22 L29.86 30.06"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="star"><path class="b" d="M21 4.68 L25.76 16.17 L38.16 17.15 L28.7 25.22 L31.6 37.31 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 Z"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="star"><path d="M21 4.68 L25.76 16.17 L38.16 17.15 L28.7 25.22 L31.6 37.31 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 Z" fill="#FFB931" stroke="#FFB931"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {star: null, mark: null},
  motion: [{verb: "ring", part: "star", pivot: [24, 25.6], amp: 10, cycles: 2, tone: "none", sfx: "sparkle"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
