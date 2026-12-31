// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "more-vertical-simple",
  label: "More vertical simple",
  group: "Basics",
  story: "Dots bounce from top to bottom",
  color: "#5865F2",
  body: "ui",
  size: 0.7,
  simple: "more-vertical",
  line: `<g data-part="dot1"><circle class="pt" cx="24" cy="10" r="3.2"/></g><g data-part="dot2"><circle class="pt" cx="24" cy="24" r="3.2"/></g><g data-part="dot3"><circle class="pt" cx="24" cy="38" r="3.2"/></g>`,
  glyph: `<g data-part="dot1"><circle class="pt" cx="24" cy="10" r="3.2"/></g><g data-part="dot2"><circle class="pt" cx="24" cy="24" r="3.2"/></g><g data-part="dot3"><circle class="pt" cx="24" cy="38" r="3.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="dot1"><circle cx="24" cy="10" r="3.2" fill="#5865F2"/></g><g data-part="dot2"><circle cx="24" cy="24" r="3.2" fill="#5865F2"/></g><g data-part="dot3"><circle cx="24" cy="38" r="3.2" fill="#5865F2"/></g></g></svg>`,
  parts: {dot1: null, dot2: null, dot3: null},
  motion: [{verb: "slide", part: "dot1", by: [4, 0], hold: 20, delay: 0, sfx: "dots"}, {verb: "slide", part: "dot2", by: [4, 0], hold: 20, delay: 90, sfx: "none"}, {verb: "slide", part: "dot3", by: [4, 0], hold: 20, delay: 180, sfx: "none"}],
};
