// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "credit-card-simple",
  label: "Credit card simple",
  group: "Payments",
  story: "Card flips to its striped back",
  color: "#FF6B5B",
  simple: "credit-card",
  line: `<g data-part="front"><path class="s" d="M11.5 10 H36.5 A6.5 6.5 0 0 1 43 16.5 V31.5 A6.5 6.5 0 0 1 36.5 38 H11.5 A6.5 6.5 0 0 1 5 31.5 V16.5 A6.5 6.5 0 0 1 11.5 10 Z"/><path d="M5 19.5h38 M13 30h7"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M11.5 10 H36.5 A6.5 6.5 0 0 1 43 16.5 V31.5 A6.5 6.5 0 0 1 36.5 38 H11.5 A6.5 6.5 0 0 1 5 31.5 V16.5 A6.5 6.5 0 0 1 11.5 10 Z"/><path class="ko i" d="M5 19.5h38"/><path class="ko i" d="M13 30h7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M11.5 10 H36.5 A6.5 6.5 0 0 1 43 16.5 V31.5 A6.5 6.5 0 0 1 36.5 38 H11.5 A6.5 6.5 0 0 1 5 31.5 V16.5 A6.5 6.5 0 0 1 11.5 10 Z" fill="#FF6B5B" stroke="#FF6B5B"/><path d="M5 19.5h38" fill="none" stroke="#fff"/><path d="M13 30h7" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {front: null},
  motion: [{verb: "open", part: "front", hinge: [24, 24], mode: "fold", axis: "x", fold: -1, hold: 420, material: "hard"}],
};
