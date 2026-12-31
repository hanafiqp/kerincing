// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevrons-left-simple",
  label: "Chevrons left simple",
  group: "Chevrons & corners",
  story: "Two chevrons skip left, one after the other",
  color: "#FFC21F",
  body: "ui",
  size: 0.6,
  simple: "chevrons-left",
  line: `<g data-part="tail"><path class="liq" d="M37.55 9.46 L27.31 24 L37.55 38.54"/></g><g data-part="lead"><path class="liq" d="M21.55 9.46 L11.31 24 L21.55 38.54"/></g>`,
  glyph: `<g data-part="tail"><path class="i o" d="M37.55 9.46 L27.31 24 L37.55 38.54"/></g><g data-part="lead"><path class="i o" d="M21.55 9.46 L11.31 24 L21.55 38.54"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="tail"><path d="M37.55 9.46 L27.31 24 L37.55 38.54" fill="none" stroke="#FFC21F" stroke-width="4.8"/></g><g data-part="lead"><path d="M21.55 9.46 L11.31 24 L21.55 38.54" fill="none" stroke="#FFC21F" stroke-width="4.8"/></g></g></svg>`,
  parts: {tail: null, lead: null},
  motion: [{verb: "slide", part: "lead", by: [-3.6, 0], hold: 330, material: "switch", sfx: "leap"}, {verb: "slide", sfx: "none", part: "tail", by: [-3.6, 0], hold: 110, material: "switch", delay: 110}],
};
