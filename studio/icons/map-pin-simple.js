// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "map-pin-simple",
  label: "Map pin simple",
  group: "Maps & places",
  story: "Pin hops up and drops on its spot",
  color: "#F04A50",
  accent: "#FFB547",
  simple: "map-pin",
  line: `<g data-part="pin"><path class="s" d="M24 43C15 33.5 9 27 9 19.5a15 15 0 0 1 30 0C39 27 33 33.5 24 43Z"/><g data-part="spot"><path class="s lt" d="M29 19.5 A5 5 0 0 1 24 24.5 A5 5 0 0 1 19 19.5 A5 5 0 0 1 24 14.5 A5 5 0 0 1 29 19.5 Z"/></g></g>`,
  glyph: `<g data-part="pin"><path class="b" d="M24 43C15 33.5 9 27 9 19.5a15 15 0 0 1 30 0C39 27 33 33.5 24 43Z"/><g data-part="spot"><path class="ko n" d="M29 19.5 A5 5 0 0 1 24 24.5 A5 5 0 0 1 19 19.5 A5 5 0 0 1 24 14.5 A5 5 0 0 1 29 19.5 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pin"><path d="M24 43C15 33.5 9 27 9 19.5a15 15 0 0 1 30 0C39 27 33 33.5 24 43Z" fill="#F04A50" stroke="#F04A50"/><g data-part="spot"><path d="M29 19.5 A5 5 0 0 1 24 24.5 A5 5 0 0 1 19 19.5 A5 5 0 0 1 24 14.5 A5 5 0 0 1 29 19.5 Z" fill="#fff"/></g></g></g></svg>`,
  parts: {pin: null, spot: "pin"},
  motion: [{verb: "slide", part: "pin", by: [0, -2.5], hold: 90, material: "none", sfx: "boing"}, {verb: "pop", part: "spot", scale: 1.3, delay: 480, tone: "none", sfx: "none"}],
};
