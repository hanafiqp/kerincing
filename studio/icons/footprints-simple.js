// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "footprints-simple",
  label: "Footprints simple",
  group: "Body",
  story: "Steps, one after the other",
  color: "#8B5CF6",
  accent: "#B79CFF",
  body: "ui",
  size: 0.6,
  simple: "footprints",
  line: `<g data-part="front"><path class="s" d="M28 29.5C26 22 27 13 33.5 13S41 23 38.5 29.5Z"/><path class="s" d="M28.3 36h9.2v2.3a4.6 4.6 0 0 1-9.2 0Z"/></g><g data-part="back"><path class="s" d="M9.5 24.5C7 18 8 8 14.5 8s7.3 9 5.5 16.5Z"/><path class="s" d="M10.5 31h9.2v2.3a4.6 4.6 0 0 1-9.2 0Z"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M28 29.5C26 22 27 13 33.5 13S41 23 38.5 29.5Z"/><path class="b" d="M28.3 36h9.2v2.3a4.6 4.6 0 0 1-9.2 0Z"/></g><g data-part="back"><path class="b" d="M9.5 24.5C7 18 8 8 14.5 8s7.3 9 5.5 16.5Z"/><path class="b" d="M10.5 31h9.2v2.3a4.6 4.6 0 0 1-9.2 0Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M28 29.5C26 22 27 13 33.5 13S41 23 38.5 29.5Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M28.3 36h9.2v2.3a4.6 4.6 0 0 1-9.2 0Z" fill="#8B5CF6" stroke="#8B5CF6"/></g><g data-part="back"><path d="M9.5 24.5C7 18 8 8 14.5 8s7.3 9 5.5 16.5Z" fill="#8B5CF6" stroke="#8B5CF6"/><path d="M10.5 31h9.2v2.3a4.6 4.6 0 0 1-9.2 0Z" fill="#8B5CF6" stroke="#8B5CF6"/></g></g></svg>`,
  parts: {front: null, back: null},
  motion: [{verb: "slide", part: "back", by: [0, -3], hold: 50, sfx: "chop"}, {verb: "slide", part: "front", by: [0, -3], hold: 50, sfx: "none", delay: 170}],
};
