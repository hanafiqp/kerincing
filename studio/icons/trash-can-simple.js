// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "trash-can-simple",
  label: "Trash can simple",
  group: "Office & tech",
  story: "Opens and shuts",
  color: "#FF8FB8",
  simple: "trash-can",
  line: `<path class="s" d="M10.5 12 L12.3 37.8 A5 5 0 0 0 17.3 42.5 H30.7 A5 5 0 0 0 35.7 37.8 L37.5 12"/><g data-part="lid"><path d="M6.5 12 H41.5 M18 12 V8.5 A3 3 0 0 1 21 5.5 H27 A3 3 0 0 1 30 8.5 V12"/></g><path d="M20 21 V33 M28 21 V33"/>`,
  glyph: `<path class="b" d="M10.5 12 L12.3 37.8 A5 5 0 0 0 17.3 42.5 H30.7 A5 5 0 0 0 35.7 37.8 L37.5 12"/><g data-part="lid"><path class="i" d="M6.5 12 H41.5"/><path class="i" d="M18 12 V8.5 A3 3 0 0 1 21 5.5 H27 A3 3 0 0 1 30 8.5 V12"/></g><path class="ko i" d="M20 21 V33"/><path class="ko i" d="M28 21 V33"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 12 L12.3 37.8 A5 5 0 0 0 17.3 42.5 H30.7 A5 5 0 0 0 35.7 37.8 L37.5 12" fill="#FF8FB8" stroke="#FF8FB8"/><g data-part="lid"><path d="M6.5 12 H41.5" fill="none" stroke="#FF8FB8"/><path d="M18 12 V8.5 A3 3 0 0 1 21 5.5 H27 A3 3 0 0 1 30 8.5 V12" fill="none" stroke="#FF8FB8"/></g><path d="M20 21 V33" fill="none" stroke="#fff"/><path d="M28 21 V33" fill="none" stroke="#fff"/></g></svg>`,
  parts: {lid: null},
  motion: [{verb: "open", part: "lid", hinge: [41.5, 12], angle: 11, hold: 420, material: "hard"}],
};
