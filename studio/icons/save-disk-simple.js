// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "save-disk-simple",
  label: "Save simple",
  group: "Files & documents",
  story: "Shutter slides open, disk clicks in, beeps",
  color: "#E64980",
  simple: "save-disk",
  line: `<g data-part="disk"><path class="s" d="M11 6 H31 L42 17 V37 A5 5 0 0 1 37 42 H11 A5 5 0 0 1 6 37 V11 A5 5 0 0 1 11 6 Z"/><path d="M15 42 V29 H33 V42"/><g data-part="shutter"><path d="M16 6 V16 H28 V6"/></g></g>`,
  glyph: `<g data-part="disk"><path class="b" d="M11 6 H31 L42 17 V37 A5 5 0 0 1 37 42 H11 A5 5 0 0 1 6 37 V11 A5 5 0 0 1 11 6 Z"/><g data-part="shutter"><path class="ko i" d="M16 6 V16 H28 V6"/></g><path class="ko i" d="M15 42 V29 H33 V42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="disk"><path d="M11 6 H31 L42 17 V37 A5 5 0 0 1 37 42 H11 A5 5 0 0 1 6 37 V11 A5 5 0 0 1 11 6 Z" fill="#E64980" stroke="#E64980"/><g data-part="shutter"><path d="M16 6 V16 H28 V6" fill="none" stroke="#fff"/></g><path d="M15 42 V29 H33 V42" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {disk: null, shutter: "disk"},
  motion: [{verb: "slide", part: "shutter", by: [-3, 0], hold: 300, material: "switch"}, {verb: "press", part: "disk", depth: 2, delay: 480, sfx: "beep"}],
};
