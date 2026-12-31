// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevrons-down-simple",
  label: "Chevrons down simple",
  group: "Basic arrows",
  story: "Two chevrons skip down, one after the other",
  color: "#FF8A3D",
  body: "ui",
  size: 0.8,
  simple: "chevrons-down",
  line: `<g data-part="tail"><path class="liq" d="M39.6 9.4 L26.45 18.67 Q24 20.4 21.55 18.67 L8.4 9.4"/></g><g data-part="lead"><path class="liq" d="M39.6 25.4 L26.45 34.67 Q24 36.4 21.55 34.67 L8.4 25.4"/></g>`,
  glyph: `<g data-part="tail"><path class="i o" d="M39.6 9.4 L26.45 18.67 Q24 20.4 21.55 18.67 L8.4 9.4"/></g><g data-part="lead"><path class="i o" d="M39.6 25.4 L26.45 34.67 Q24 36.4 21.55 34.67 L8.4 25.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="tail"><path d="M39.6 9.4 L26.45 18.67 Q24 20.4 21.55 18.67 L8.4 9.4" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g><g data-part="lead"><path d="M39.6 25.4 L26.45 34.67 Q24 36.4 21.55 34.67 L8.4 25.4" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {tail: null, lead: null},
  motion: [{verb: "slide", part: "lead", by: [0, 3.6], hold: 330, material: "switch", sfx: "leapdown"}, {verb: "slide", part: "tail", by: [0, 3.6], hold: 110, material: "switch", delay: 110, sfx: "none"}],
};
