// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "add-file-simple",
  label: "Add file simple",
  group: "Files & documents",
  story: "New page slides up, plus badge pops",
  color: "#FF922B",
  accent: "#40C057",
  simple: "add-file",
  line: `<g data-part="sheet"><path class="s" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><path d="M28 5.5 V16.5 H39"/><g data-part="badge"><path d="M24 22 V35 M17.5 28.5 H30.5"/></g></g>`,
  glyph: `<g data-part="sheet"><path class="b" d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z"/><g data-part="badge"><path class="ko i" d="M24 22 V35"/><path class="ko i" d="M17.5 28.5 H30.5"/></g><path class="ko i" d="M28 5.5 V16.5 H39"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sheet"><path d="M28 5.5 H14 A5 5 0 0 0 9 10.5 V37.5 A5 5 0 0 0 14 42.5 H34 A5 5 0 0 0 39 37.5 V16.5 Z" fill="#FF922B" stroke="#FF922B"/><g data-part="badge"><path d="M24 22 V35" fill="none" stroke="#fff"/><path d="M17.5 28.5 H30.5" fill="none" stroke="#fff"/></g><path d="M28 5.5 V16.5 H39" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {sheet: null, badge: "sheet"},
  motion: [{verb: "slide", part: "sheet", by: [0, -2.5], hold: 260, material: "none", sfx: "rustle"}, {verb: "pop", part: "badge", scale: 1.25, delay: 220}],
};
