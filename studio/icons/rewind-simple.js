// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "rewind-simple",
  label: "Rewind simple",
  group: "Media controls",
  story: "Arrows rush back, one after the other",
  color: "#8B5CF6",
  simple: "rewind",
  line: `<g data-part="back"><path class="s" d="M43 12.5 V35.5 A2.3 2.3 0 0 1 39.2 37.2 L28.3 25.8 A2.6 2.6 0 0 1 28.3 22.2 L39.2 10.8 A2.3 2.3 0 0 1 43 12.5 Z"/></g><g data-part="front"><path class="s" d="M20 12.5 V35.5 A2.3 2.3 0 0 1 16.2 37.2 L5.3 25.8 A2.6 2.6 0 0 1 5.3 22.2 L16.2 10.8 A2.3 2.3 0 0 1 20 12.5 Z"/></g>`,
  glyph: `<g data-part="back"><path class="b" d="M43 12.5 V35.5 A2.3 2.3 0 0 1 39.2 37.2 L28.3 25.8 A2.6 2.6 0 0 1 28.3 22.2 L39.2 10.8 A2.3 2.3 0 0 1 43 12.5 Z"/></g><g data-part="front"><path class="b" d="M20 12.5 V35.5 A2.3 2.3 0 0 1 16.2 37.2 L5.3 25.8 A2.6 2.6 0 0 1 5.3 22.2 L16.2 10.8 A2.3 2.3 0 0 1 20 12.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="back"><path d="M43 12.5 V35.5 A2.3 2.3 0 0 1 39.2 37.2 L28.3 25.8 A2.6 2.6 0 0 1 28.3 22.2 L39.2 10.8 A2.3 2.3 0 0 1 43 12.5 Z" fill="#8B5CF6" stroke="#8B5CF6"/></g><g data-part="front"><path d="M20 12.5 V35.5 A2.3 2.3 0 0 1 16.2 37.2 L5.3 25.8 A2.6 2.6 0 0 1 5.3 22.2 L16.2 10.8 A2.3 2.3 0 0 1 20 12.5 Z" fill="#8B5CF6" stroke="#8B5CF6"/></g></g></svg>`,
  parts: {back: null, front: null},
  motion: [{verb: "slide", part: "front", by: [-2.5, 0], hold: 160, sfx: "swoosh"}, {verb: "slide", part: "back", by: [-2.5, 0], hold: 160, delay: 110, material: "none"}],
};
