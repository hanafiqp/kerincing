// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-left-to-line-simple",
  label: "Arrow left to line simple",
  group: "Basic arrows",
  story: "Arrow flies left and bumps the bar",
  color: "#FFC21F",
  body: "ui",
  size: 0.8,
  simple: "arrow-left-to-line",
  line: `<g data-part="bar"><path class="liq" d="M8.25 40.2 L8.25 7.8"/></g><g data-part="arrow"><path class="liq" d="M18.42 24 L42.2 24 M27.58 13.28 L18.42 24 L27.58 34.72"/></g>`,
  glyph: `<g data-part="bar"><path class="i o" d="M8.25 40.2 L8.25 7.8"/></g><g data-part="arrow"><path class="i o" d="M18.42 24 L42.2 24"/><path class="i o" d="M27.58 13.28 L18.42 24 L27.58 34.72"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bar"><path d="M8.25 40.2 L8.25 7.8" fill="none" stroke="#FFC21F" stroke-width="4.8"/></g><g data-part="arrow"><path d="M18.42 24 L42.2 24" fill="none" stroke="#FFC21F" stroke-width="4.8"/><path d="M27.58 13.28 L18.42 24 L27.58 34.72" fill="none" stroke="#FFC21F" stroke-width="4.8"/></g></g></svg>`,
  parts: {bar: null, arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [-3, 0], hold: 140, material: "whoosh", sfx: "arrive"}, {verb: "slide", part: "bar", by: [-2, 0], hold: 60, material: "switch", delay: 220, sfx: "none"}],
};
