// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "diamond-heart-simple",
  label: "Diamond heart simple",
  group: "Everyday actions",
  story: "Gem glints, heart beats",
  color: "#22B8F0",
  accent: "#FF5C93",
  body: "glass",
  size: 0.4,
  simple: "diamond-heart",
  line: `<g data-part="gem"><path class="s n" d="M22.95 37.84 L22 39 L4 17 L12 6 L32 6 L40 17 L33.68 24.72 L32.98 24.9 L31.5 25.08 L29.36 25.82 L27.32 26.92 L25.61 28.5 L24.68 29.75 L23.64 31.84 L23.28 33.34 L23.08 34.86 L23.06 36.36 L23.21 37.11 Z"/><path d="M23.11 37.65 L22 39 L4 17 L12 6 L32 6 L40 17 L33.68 24.72 M4 17 L40 17"/></g><g data-part="mark"><path class="s ac" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  glyph: `<g data-part="gem"><path class="b" d="M12 6 H32 L40 17 L22 39 L4 17 Z"/><path class="ko i" d="M4 17 H40"/></g><path class="gap b" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/><g data-part="mark"><path class="i" d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="gem"><path d="M12 6 H32 L40 17 L22 39 L4 17 Z" fill="#22B8F0" stroke="#22B8F0"/><path d="M4 17 H40" fill="none" stroke="#fff"/></g><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 44 L30 37.6 A4.2 4.2 0 0 1 36.5 32.4 A4.2 4.2 0 0 1 43 37.6 Z" fill="none" stroke="#FF5C93"/></g></g></svg>`,
  parts: {gem: null, mark: null},
  motion: [{verb: "ring", part: "gem", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "sparkle"}, {verb: "pop", part: "mark", scale: 1.28, beats: 2, gap: 190, tone: "beat", delay: 150}],
};
