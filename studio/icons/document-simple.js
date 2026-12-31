// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "document-simple",
  label: "Document simple",
  group: "Files & documents",
  story: "Slides out and back",
  color: "#4D8BF5",
  simple: "document",
  line: `<g data-part="front"><path class="s" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><path d="M28 5.5 V16.5 H39"/><path d="M17 26 H31 M17 34 H26"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><path class="ko i" d="M28 5.5 V16.5 H39"/><path class="ko i" d="M17 26 H31"/><path class="ko i" d="M17 34 H26"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M28 5.5 V16.5 H39" fill="none" stroke="#fff"/><path d="M17 26 H31" fill="none" stroke="#fff"/><path d="M17 34 H26" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {front: null},
  motion: [{verb: "slide", part: "front", by: [0, -2.5], hold: 160, sfx: "rustle", material: "paper"}],
};
