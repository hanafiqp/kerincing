// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevrons-right-simple",
  label: "Chevrons right simple",
  group: "Chevrons & corners",
  story: "Two chevrons skip right, one after the other",
  color: "#2F9BFF",
  body: "ui",
  size: 0.5,
  simple: "chevrons-right",
  line: `<g data-part="tail"><path class="liq" d="M10.45 38.54 L20.69 24 L10.45 9.46"/></g><g data-part="lead"><path class="liq" d="M26.45 38.54 L36.69 24 L26.45 9.46"/></g>`,
  glyph: `<g data-part="tail"><path class="i o" d="M10.45 38.54 L20.69 24 L10.45 9.46"/></g><g data-part="lead"><path class="i o" d="M26.45 38.54 L36.69 24 L26.45 9.46"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="tail"><path d="M10.45 38.54 L20.69 24 L10.45 9.46" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="lead"><path d="M26.45 38.54 L36.69 24 L26.45 9.46" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {tail: null, lead: null},
  motion: [{verb: "slide", part: "lead", by: [3.6, 0], hold: 330, material: "switch", sfx: "leap"}, {verb: "slide", sfx: "none", part: "tail", by: [3.6, 0], hold: 110, material: "switch", delay: 110}],
};
