// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "star-arrow-up-simple",
  label: "Star arrow up simple",
  group: "Goals & flags",
  story: "Star twinkles, arrow darts",
  color: "#FFB931",
  accent: "#2FC274",
  body: "glass",
  size: 0.6,
  simple: "star-arrow-up",
  line: `<g data-part="star"><path class="s n" d="M24.39 32.9 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 L21 4.68 L25.76 16.17 L38.16 17.15 L28.7 25.22 L29.28 27.64 L29.15 27.91 L28.34 28.64 L27.61 29.45 L27.36 29.6 L26.64 30.45 L25.96 31.02 L25.82 31.27 L25.39 31.7 L24.78 32.71 Z"/><path d="M24.39 32.9 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 L21 4.68 L25.76 16.17 L38.16 17.15 L28.7 25.22 L29.28 27.64"/></g><g data-part="mark"><path class="liq" d="M36.5 44 V30 M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  glyph: `<g data-part="star"><path class="b" d="M21 4.68 L25.76 16.17 L38.16 17.15 L28.7 25.22 L31.6 37.31 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 Z"/></g><path class="gap i" d="M36.5 44 V30"/><path class="gap i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/><g data-part="mark"><path class="i" d="M36.5 44 V30"/><path class="i" d="M30.5 35.5 L36.5 29.5 L42.5 35.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="star"><path d="M21 4.68 L25.76 16.17 L38.16 17.15 L28.7 25.22 L31.6 37.31 L21 30.82 L10.4 37.31 L13.3 25.22 L3.84 17.15 L16.24 16.17 Z" fill="#FFB931" stroke="#FFB931"/></g><path d="M36.5 44 V30" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 V30" fill="none" stroke="#2FC274"/><path d="M30.5 35.5 L36.5 29.5 L42.5 35.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {star: null, mark: null},
  motion: [{verb: "ring", part: "star", pivot: [24, 25.6], amp: 10, cycles: 2, tone: "none", sfx: "sparkle"}, {part: "mark", verb: "slide", by: [0, -3.4], hold: 70, sfx: "rise", delay: 150}],
};
