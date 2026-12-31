// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bookmark-check-simple",
  label: "Bookmark check simple",
  group: "Basic documents",
  story: "Ribbon drops, check lands",
  color: "#FF6B57",
  accent: "#2FC274",
  body: "paper",
  size: 0.8,
  simple: "bookmark-check",
  line: `<g data-part="ribbon"><path class="s" d="M11 11 A5 5 0 0 1 16 6 H32 A5 5 0 0 1 37 11 V42 L24 33 L11 42 Z"/><g data-part="mark"><path class="liq" d="M17 19.5 L22 24.5 L31 14"/></g></g>`,
  glyph: `<g data-part="ribbon"><path class="b" d="M11 11 A5 5 0 0 1 16 6 H32 A5 5 0 0 1 37 11 V42 L24 33 L11 42 Z"/><g data-part="mark"><path class="ko i" d="M17 19.5 L22 24.5 L31 14"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ribbon"><path d="M11 11 A5 5 0 0 1 16 6 H32 A5 5 0 0 1 37 11 V42 L24 33 L11 42 Z" fill="#FF6B57" stroke="#FF6B57"/><g data-part="mark"><path d="M17 19.5 L22 24.5 L31 14" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {ribbon: null, mark: "ribbon"},
  motion: [{verb: "slide", part: "ribbon", by: [0, 2.5], hold: 50, material: "drawer", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.2, sfx: "success", delay: 150}],
};
