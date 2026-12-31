// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "corner-down-right-simple",
  label: "Corner down right simple",
  group: "Chevrons & corners",
  story: "Arrow turns the corner to the right",
  color: "#8B5CF6",
  body: "ui",
  size: 0.7,
  simple: "corner-down-right",
  line: `<g data-part="arrow"><g data-part="turn"><path class="liq" d="M40.56 30 L10.75 30 L10.75 5.8 M31.23 40.57 L40.56 30 L31.23 19.43"/></g></g>`,
  glyph: `<g data-part="arrow"><g data-part="turn"><path class="i o" d="M40.56 30 L10.75 30 L10.75 5.8"/><path class="i o" d="M31.23 40.57 L40.56 30 L31.23 19.43"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><g data-part="turn"><path d="M40.56 30 L10.75 30 L10.75 5.8" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M31.23 40.57 L40.56 30 L31.23 19.43" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g></g></g></svg>`,
  parts: {arrow: null, turn: "arrow"},
  motion: [{verb: "slide", part: "arrow", by: [0, 2.5], hold: 60, material: "none"}, {verb: "slide", part: "turn", by: [3, 0], hold: 200, material: "whoosh", delay: 200, sfx: "bend"}],
};
