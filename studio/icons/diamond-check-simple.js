// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "diamond-check-simple",
  label: "Diamond check simple",
  group: "Basic shopping",
  story: "Gem glints, check lands",
  color: "#22B8F0",
  accent: "#2FC274",
  body: "glass",
  size: 0.4,
  simple: "diamond-check",
  line: `<g data-part="gem"><path class="s n" d="M22.95 37.84 L22 39 L4 17 L12 6 L32 6 L40 17 L28.95 30.51 L28.68 30.68 L27.82 30.84 L26.27 31.49 L24.95 32.52 L24.42 33.15 L23.58 34.58 L23.52 34.98 L23.24 35.77 L23.12 37.41 Z"/><path d="M23.11 37.65 L22 39 L4 17 L12 6 L32 6 L40 17 L28.95 30.51 M4 17 L40 17"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="gem"><path class="b" d="M12 6 H32 L40 17 L22 39 L4 17 Z"/><path class="ko i" d="M4 17 H40"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="gem"><path d="M12 6 H32 L40 17 L22 39 L4 17 Z" fill="#22B8F0" stroke="#22B8F0"/><path d="M4 17 H40" fill="none" stroke="#fff"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#2FC274"/></g></g></svg>`,
  parts: {gem: null, mark: null},
  motion: [{verb: "ring", part: "gem", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
