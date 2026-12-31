// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-left-from-line-simple",
  label: "Arrow left from line simple",
  group: "Basic arrows",
  story: "Arrow lifts off the bar and flies left",
  color: "#FFC21F",
  body: "ui",
  size: 0.8,
  simple: "arrow-left-from-line",
  line: `<g data-part="bar"><path class="liq" d="M39.85 40.2 L39.85 7.8"/></g><g data-part="arrow"><path class="liq" d="M6.92 24 L30.7 24 M16.08 13.28 L6.92 24 L16.08 34.72"/></g>`,
  glyph: `<g data-part="bar"><path class="i o" d="M39.85 40.2 L39.85 7.8"/></g><g data-part="arrow"><path class="i o" d="M6.92 24 L30.7 24"/><path class="i o" d="M16.08 13.28 L6.92 24 L16.08 34.72"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bar"><path d="M39.85 40.2 L39.85 7.8" fill="none" stroke="#FFC21F" stroke-width="4.8"/></g><g data-part="arrow"><path d="M6.92 24 L30.7 24" fill="none" stroke="#FFC21F" stroke-width="4.8"/><path d="M16.08 13.28 L6.92 24 L16.08 34.72" fill="none" stroke="#FFC21F" stroke-width="4.8"/></g></g></svg>`,
  parts: {bar: null, arrow: null},
  motion: [{verb: "press", part: "bar", depth: 1.4, sfx: "depart"}, {verb: "slide", part: "arrow", by: [-3, 0], hold: 160, material: "whoosh", delay: 80, sfx: "none"}],
};
