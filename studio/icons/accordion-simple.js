// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "accordion-simple",
  label: "Accordion simple",
  group: "Music",
  story: "Bellows squeeze, a reedy chord wheezes",
  color: "#F2464F",
  accent: "#FFC23D",
  simple: "accordion",
  line: `<g data-part="left"><path class="s" d="M7.5 8 H11.5 A3 3 0 0 1 14.5 11 V37 A3 3 0 0 1 11.5 40 H7.5 A3 3 0 0 1 4.5 37 V11 A3 3 0 0 1 7.5 8 Z"/></g><g data-part="right"><path class="s" d="M36.5 8 H40.5 A3 3 0 0 1 43.5 11 V37 A3 3 0 0 1 40.5 40 H36.5 A3 3 0 0 1 33.5 37 V11 A3 3 0 0 1 36.5 8 Z"/></g><g data-part="bellows"><path d="M14.5 11.5 L19.2 15.5 L24 11.5 L28.8 15.5 L33.5 11.5 M14.5 36.5 L19.2 32.5 L24 36.5 L28.8 32.5 L33.5 36.5"/></g>`,
  glyph: `<g data-part="left"><path class="b" d="M7.5 8 H11.5 A3 3 0 0 1 14.5 11 V37 A3 3 0 0 1 11.5 40 H7.5 A3 3 0 0 1 4.5 37 V11 A3 3 0 0 1 7.5 8 Z"/></g><g data-part="right"><path class="b" d="M36.5 8 H40.5 A3 3 0 0 1 43.5 11 V37 A3 3 0 0 1 40.5 40 H36.5 A3 3 0 0 1 33.5 37 V11 A3 3 0 0 1 36.5 8 Z"/></g><g data-part="bellows"><path class="i" d="M14.5 11.5 L19.2 15.5 L24 11.5 L28.8 15.5 L33.5 11.5"/><path class="i" d="M14.5 36.5 L19.2 32.5 L24 36.5 L28.8 32.5 L33.5 36.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="left"><path d="M7.5 8 H11.5 A3 3 0 0 1 14.5 11 V37 A3 3 0 0 1 11.5 40 H7.5 A3 3 0 0 1 4.5 37 V11 A3 3 0 0 1 7.5 8 Z" fill="#F2464F" stroke="#F2464F"/></g><g data-part="right"><path d="M36.5 8 H40.5 A3 3 0 0 1 43.5 11 V37 A3 3 0 0 1 40.5 40 H36.5 A3 3 0 0 1 33.5 37 V11 A3 3 0 0 1 36.5 8 Z" fill="#F2464F" stroke="#F2464F"/></g><g data-part="bellows"><path d="M14.5 11.5 L19.2 15.5 L24 11.5 L28.8 15.5 L33.5 11.5" fill="none" stroke="#F2464F"/><path d="M14.5 36.5 L19.2 32.5 L24 36.5 L28.8 32.5 L33.5 36.5" fill="none" stroke="#F2464F"/></g></g></svg>`,
  parts: {left: null, right: null, bellows: null},
  motion: [{verb: "open", sfx: "reed", part: "bellows", hinge: [24, 24], mode: "fold", axis: "x", fold: 0.76, hold: 420}, {verb: "open", sfx: "none", part: "left", hinge: [15, 24], angle: 0, lift: [2.6, 0], hold: 420}, {verb: "open", sfx: "none", part: "right", hinge: [33, 24], angle: 0, lift: [-2.6, 0], hold: 420}],
};
