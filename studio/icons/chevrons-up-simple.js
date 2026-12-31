// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevrons-up-simple",
  label: "Chevrons up simple",
  group: "Basic arrows",
  story: "Two chevrons skip up, one after the other",
  color: "#3CCB6C",
  body: "ui",
  size: 0.8,
  simple: "chevrons-up",
  line: `<g data-part="tail"><path class="liq" d="M8.4 38.6 L21.55 29.33 Q24 27.6 26.45 29.33 L39.6 38.6"/></g><g data-part="lead"><path class="liq" d="M8.4 22.6 L21.55 13.33 Q24 11.6 26.45 13.33 L39.6 22.6"/></g>`,
  glyph: `<g data-part="tail"><path class="i o" d="M8.4 38.6 L21.55 29.33 Q24 27.6 26.45 29.33 L39.6 38.6"/></g><g data-part="lead"><path class="i o" d="M8.4 22.6 L21.55 13.33 Q24 11.6 26.45 13.33 L39.6 22.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="tail"><path d="M8.4 38.6 L21.55 29.33 Q24 27.6 26.45 29.33 L39.6 38.6" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g><g data-part="lead"><path d="M8.4 22.6 L21.55 13.33 Q24 11.6 26.45 13.33 L39.6 22.6" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g></g></svg>`,
  parts: {tail: null, lead: null},
  motion: [{verb: "slide", part: "lead", by: [0, -3.6], hold: 330, material: "switch", sfx: "leapup"}, {verb: "slide", part: "tail", by: [0, -3.6], hold: 110, material: "switch", delay: 110, sfx: "none"}],
};
