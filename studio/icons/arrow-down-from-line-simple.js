// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-down-from-line-simple",
  label: "Arrow down from line simple",
  group: "Basic arrows",
  story: "Arrow lifts off the bar and flies down",
  color: "#FF8A3D",
  body: "ui",
  size: 0.8,
  simple: "arrow-down-from-line",
  line: `<g data-part="bar"><path class="liq" d="M40.2 8.15 L7.8 8.15"/></g><g data-part="arrow"><path class="liq" d="M24 41.08 L24 17.3 M13.28 31.92 L24 41.08 L34.72 31.92"/></g>`,
  glyph: `<g data-part="bar"><path class="i o" d="M40.2 8.15 L7.8 8.15"/></g><g data-part="arrow"><path class="i o" d="M24 41.08 L24 17.3"/><path class="i o" d="M13.28 31.92 L24 41.08 L34.72 31.92"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bar"><path d="M40.2 8.15 L7.8 8.15" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g><g data-part="arrow"><path d="M24 41.08 L24 17.3" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M13.28 31.92 L24 41.08 L34.72 31.92" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {bar: null, arrow: null},
  motion: [{verb: "press", part: "bar", depth: 1.4, sfx: "depart"}, {verb: "slide", part: "arrow", by: [0, 3], hold: 160, material: "whoosh", delay: 80, sfx: "none"}],
};
