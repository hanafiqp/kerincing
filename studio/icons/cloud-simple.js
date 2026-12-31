// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cloud-simple",
  label: "Cloud simple",
  group: "Weather & nature",
  story: "Swings",
  color: "#4DA6F2",
  simple: "cloud",
  line: `<g data-part="front"><path class="s" d="M14.5 38a9.5 9.5 0 0 1-1.2-18.9 12 12 0 0 1 23-1.3A10.3 10.3 0 0 1 33.7 38Z"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M14.5 38a9.5 9.5 0 0 1-1.2-18.9 12 12 0 0 1 23-1.3A10.3 10.3 0 0 1 33.7 38Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M14.5 38a9.5 9.5 0 0 1-1.2-18.9 12 12 0 0 1 23-1.3A10.3 10.3 0 0 1 33.7 38Z" fill="#4DA6F2" stroke="#4DA6F2"/></g></g></svg>`,
  parts: {front: null},
  motion: [{verb: "ring", part: "front", pivot: [24, 46], amp: 6, cycles: 2, tone: "none", sfx: "swoosh"}],
};
