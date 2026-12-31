// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-up-from-line-simple",
  label: "Arrow up from line simple",
  group: "Basic arrows",
  story: "Arrow lifts off the bar and flies up",
  color: "#3CCB6C",
  body: "ui",
  size: 0.8,
  simple: "arrow-up-from-line",
  line: `<g data-part="bar"><path class="liq" d="M7.8 39.85 L40.2 39.85"/></g><g data-part="arrow"><path class="liq" d="M24 6.92 L24 30.7 M34.72 16.08 L24 6.92 L13.28 16.08"/></g>`,
  glyph: `<g data-part="bar"><path class="i o" d="M7.8 39.85 L40.2 39.85"/></g><g data-part="arrow"><path class="i o" d="M24 6.92 L24 30.7"/><path class="i o" d="M34.72 16.08 L24 6.92 L13.28 16.08"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bar"><path d="M7.8 39.85 L40.2 39.85" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g><g data-part="arrow"><path d="M24 6.92 L24 30.7" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M34.72 16.08 L24 6.92 L13.28 16.08" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g></g></svg>`,
  parts: {bar: null, arrow: null},
  motion: [{verb: "press", part: "bar", depth: 1.4, sfx: "depart"}, {verb: "slide", part: "arrow", by: [0, -3], hold: 160, material: "whoosh", delay: 80, sfx: "none"}],
};
