// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "corner-up-left-simple",
  label: "Corner up left simple",
  group: "Chevrons & corners",
  story: "Arrow turns the corner to the left",
  color: "#5B6CFF",
  body: "ui",
  size: 1.7,
  simple: "corner-up-left",
  line: `<g data-part="arrow"><g data-part="turn"><path class="liq" d="M7.44 18 L37.25 18 L37.25 42.2 M16.77 7.43 L7.44 18 L16.77 28.57"/></g></g>`,
  glyph: `<g data-part="arrow"><g data-part="turn"><path class="i o" d="M7.44 18 L37.25 18 L37.25 42.2"/><path class="i o" d="M16.77 7.43 L7.44 18 L16.77 28.57"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><g data-part="turn"><path d="M7.44 18 L37.25 18 L37.25 42.2" fill="none" stroke="#5B6CFF" stroke-width="4.8"/><path d="M16.77 7.43 L7.44 18 L16.77 28.57" fill="none" stroke="#5B6CFF" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {arrow: null, turn: "arrow"},
  motion: [{verb: "slide", part: "arrow", by: [0, -2], hold: 60, material: "none"}, {verb: "slide", part: "turn", by: [-3, 0], hold: 200, material: "whoosh", delay: 200, sfx: "bend"}],
};
