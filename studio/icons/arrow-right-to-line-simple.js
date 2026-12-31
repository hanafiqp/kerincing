// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-right-to-line-simple",
  label: "Arrow right to line simple",
  group: "Basic arrows",
  story: "Arrow flies right and bumps the bar",
  color: "#2F9BFF",
  body: "ui",
  size: 0.8,
  simple: "arrow-right-to-line",
  line: `<g data-part="bar"><path class="liq" d="M39.75 7.8 L39.75 40.2"/></g><g data-part="arrow"><path class="liq" d="M29.58 24 L5.8 24 M20.42 34.72 L29.58 24 L20.42 13.28"/></g>`,
  glyph: `<g data-part="bar"><path class="i o" d="M39.75 7.8 L39.75 40.2"/></g><g data-part="arrow"><path class="i o" d="M29.58 24 L5.8 24"/><path class="i o" d="M20.42 34.72 L29.58 24 L20.42 13.28"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bar"><path d="M39.75 7.8 L39.75 40.2" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="arrow"><path d="M29.58 24 L5.8 24" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M20.42 34.72 L29.58 24 L20.42 13.28" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {bar: null, arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [3, 0], hold: 140, material: "whoosh", sfx: "arrive"}, {verb: "slide", part: "bar", by: [2, 0], hold: 60, material: "switch", delay: 220, sfx: "none"}],
};
