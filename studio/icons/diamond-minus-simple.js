// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "diamond-minus-simple",
  label: "Diamond minus simple",
  group: "Basic shopping",
  story: "Gem glints, minus slides",
  color: "#22B8F0",
  accent: "#FF8F4A",
  body: "glass",
  size: 0.4,
  simple: "diamond-minus",
  line: `<g data-part="gem"><path class="s n" d="M22.95 37.84 L22 39 L4 17 L12 6 L32 6 L40 17 L29.58 29.74 L29.03 30.16 L27.58 30.41 L26.29 30.99 L25.22 31.86 L24.22 32.9 L23.61 34.15 L23.28 35.03 L23.23 37.35 Z"/><path d="M23.11 37.65 L22 39 L4 17 L12 6 L32 6 L40 17 L29.42 29.93 M4 17 L40 17"/></g><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="gem"><path class="b" d="M12 6 H32 L40 17 L22 39 L4 17 Z"/><path class="ko i" d="M4 17 H40"/></g><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="gem"><path d="M12 6 H32 L40 17 L22 39 L4 17 Z" fill="#22B8F0" stroke="#22B8F0"/><path d="M4 17 H40" fill="none" stroke="#fff"/></g><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g></g></svg>`,
  parts: {gem: null, mark: null},
  motion: [{verb: "ring", part: "gem", pivot: [24, 42], amp: 8, cycles: 1, tone: "none", sfx: "touch"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
