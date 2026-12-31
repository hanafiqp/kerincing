// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "search-check-simple",
  label: "Search check simple",
  group: "Basic tools",
  story: "Lens looks round, check lands",
  color: "#2F9BFF",
  accent: "#2FC274",
  body: "glass",
  size: 0.8,
  simple: "search-check",
  line: `<g data-part="base"><path class="s" d="M35.5 21 A14.5 14.5 0 0 1 21 35.5 A14.5 14.5 0 0 1 6.5 21 A14.5 14.5 0 0 1 21 6.5 A14.5 14.5 0 0 1 35.5 21 Z"/><path d="M31.5 31.5 L42 42"/><g data-part="mark"><path class="liq" d="M14.5 21.5 L19 26 L27.5 16.5"/></g></g>`,
  glyph: `<g data-part="base"><path class="b" d="M35.5 21 A14.5 14.5 0 0 1 21 35.5 A14.5 14.5 0 0 1 6.5 21 A14.5 14.5 0 0 1 21 6.5 A14.5 14.5 0 0 1 35.5 21 Z"/><path class="i" d="M31.5 31.5 L42 42"/><g data-part="mark"><path class="ko i" d="M14.5 21.5 L19 26 L27.5 16.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M35.5 21 A14.5 14.5 0 0 1 21 35.5 A14.5 14.5 0 0 1 6.5 21 A14.5 14.5 0 0 1 21 6.5 A14.5 14.5 0 0 1 35.5 21 Z" fill="#2F9BFF" stroke="#2F9BFF"/><path d="M31.5 31.5 L42 42" fill="none" stroke="#2F9BFF"/><g data-part="mark"><path d="M14.5 21.5 L19 26 L27.5 16.5" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {base: null, mark: "base"},
  motion: [{verb: "slide", part: "base", by: [-2, -2], hold: 50, material: "whoosh", sfx: "touch"}, {verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150}],
};
