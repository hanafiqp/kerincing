// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "box-simple",
  label: "Box simple",
  group: "Room",
  story: "Lid lifts, a heart pops out",
  color: "#E3A469",
  simple: "box",
  line: `<path class="s" d="M7 14.5 L7 33.5 L24 43 L41 33.5 L41 14.5"/><g data-part="lid"><path class="s" d="M24 5 L41 14.5 L24 24 L7 14.5 Z"/></g><path d="M24 24 L24 43"/>`,
  glyph: `<path class="b" d="M7 14.5 L7 33.5 L24 43 L41 33.5 L41 14.5"/><g data-part="lid"><path class="gap b" d="M24 5 L41 14.5 L24 24 L7 14.5 Z"/><path class="b" d="M24 5 L41 14.5 L24 24 L7 14.5 Z"/></g><path class="ko i" d="M24 24 L24 43"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M7 14.5 L7 33.5 L24 43 L41 33.5 L41 14.5" fill="#E3A469" stroke="#E3A469"/><g data-part="lid"><path d="M24 5 L41 14.5 L24 24 L7 14.5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M24 5 L41 14.5 L24 24 L7 14.5 Z" fill="#E3A469" stroke="#E3A469"/></g><path d="M24 24 L24 43" fill="none" stroke="#fff"/></g></svg>`,
  parts: {lid: null},
  motion: [{verb: "open", part: "lid", hinge: [7, 14.5], angle: -9, material: "soft"}],
};
