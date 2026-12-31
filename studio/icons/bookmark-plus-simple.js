// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bookmark-plus-simple",
  label: "Bookmark plus simple",
  group: "Basic documents",
  story: "Ribbon drops, plus spins in",
  color: "#FF6B57",
  accent: "#5B7CFF",
  body: "paper",
  size: 0.8,
  simple: "bookmark-plus",
  line: `<g data-part="ribbon"><path class="s" d="M11 11 A5 5 0 0 1 16 6 H32 A5 5 0 0 1 37 11 V42 L24 33 L11 42 Z"/><g data-part="mark"><path class="liq" d="M24 12.5 V25.5 M17.5 19 H30.5"/></g></g>`,
  glyph: `<g data-part="ribbon"><path class="b" d="M11 11 A5 5 0 0 1 16 6 H32 A5 5 0 0 1 37 11 V42 L24 33 L11 42 Z"/><g data-part="mark"><path class="ko i" d="M24 12.5 V25.5"/><path class="ko i" d="M17.5 19 H30.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="ribbon"><path d="M11 11 A5 5 0 0 1 16 6 H32 A5 5 0 0 1 37 11 V42 L24 33 L11 42 Z" fill="#FF6B57" stroke="#FF6B57"/><g data-part="mark"><path d="M24 12.5 V25.5" fill="none" stroke="#fff"/><path d="M17.5 19 H30.5" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {ribbon: null, mark: "ribbon"},
  motion: [{verb: "slide", part: "ribbon", by: [0, 2.5], hold: 50, material: "drawer", sfx: "touch"}, {verb: "spin", part: "mark", pivot: [24, 19], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
