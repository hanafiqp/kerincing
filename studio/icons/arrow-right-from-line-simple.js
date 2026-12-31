// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-right-from-line-simple",
  label: "Arrow right from line simple",
  group: "Basic arrows",
  story: "Arrow lifts off the bar and flies right",
  color: "#2F9BFF",
  body: "ui",
  size: 0.8,
  simple: "arrow-right-from-line",
  line: `<g data-part="bar"><path class="liq" d="M8.15 7.8 L8.15 40.2"/></g><g data-part="arrow"><path class="liq" d="M41.08 24 L17.3 24 M31.92 34.72 L41.08 24 L31.92 13.28"/></g>`,
  glyph: `<g data-part="bar"><path class="i o" d="M8.15 7.8 L8.15 40.2"/></g><g data-part="arrow"><path class="i o" d="M41.08 24 L17.3 24"/><path class="i o" d="M31.92 34.72 L41.08 24 L31.92 13.28"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bar"><path d="M8.15 7.8 L8.15 40.2" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="arrow"><path d="M41.08 24 L17.3 24" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M31.92 34.72 L41.08 24 L31.92 13.28" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {bar: null, arrow: null},
  motion: [{verb: "press", part: "bar", depth: 1.4, sfx: "depart"}, {verb: "slide", part: "arrow", by: [3, 0], hold: 160, material: "whoosh", delay: 80, sfx: "none"}],
};
