// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "passport-control-simple",
  label: "Passport control simple",
  group: "Airport",
  story: "Passport read, lamp lights, gate opens",
  color: "#2FBF71",
  simple: "passport-control",
  line: `<path class="s" d="M37.5 17 H40.5 A3 3 0 0 1 43.5 20 V40 A3 3 0 0 1 40.5 43 H37.5 A3 3 0 0 1 34.5 40 V20 A3 3 0 0 1 37.5 17 Z"/><path class="s" d="M7.5 17 H10.5 A3 3 0 0 1 13.5 20 V40 A3 3 0 0 1 10.5 43 H7.5 A3 3 0 0 1 4.5 40 V20 A3 3 0 0 1 7.5 17 Z"/><g data-part="flapL"><path d="M13.5 29 H20"/></g><g data-part="flapR"><path d="M34.5 29 H28"/></g><g data-part="go"><path d="M18 9.5 L22.5 14 L31 5"/></g>`,
  glyph: `<path class="b" d="M37.5 17 H40.5 A3 3 0 0 1 43.5 20 V40 A3 3 0 0 1 40.5 43 H37.5 A3 3 0 0 1 34.5 40 V20 A3 3 0 0 1 37.5 17 Z"/><path class="b" d="M7.5 17 H10.5 A3 3 0 0 1 13.5 20 V40 A3 3 0 0 1 10.5 43 H7.5 A3 3 0 0 1 4.5 40 V20 A3 3 0 0 1 7.5 17 Z"/><g data-part="flapL"><path class="i" d="M13.5 29 H20"/></g><g data-part="flapR"><path class="i" d="M34.5 29 H28"/></g><g data-part="go"><path class="i" d="M18 9.5 L22.5 14 L31 5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M37.5 17 H40.5 A3 3 0 0 1 43.5 20 V40 A3 3 0 0 1 40.5 43 H37.5 A3 3 0 0 1 34.5 40 V20 A3 3 0 0 1 37.5 17 Z" fill="#2FBF71" stroke="#2FBF71"/><path d="M7.5 17 H10.5 A3 3 0 0 1 13.5 20 V40 A3 3 0 0 1 10.5 43 H7.5 A3 3 0 0 1 4.5 40 V20 A3 3 0 0 1 7.5 17 Z" fill="#2FBF71" stroke="#2FBF71"/><g data-part="flapL"><path d="M13.5 29 H20" fill="none" stroke="#2FBF71"/></g><g data-part="flapR"><path d="M34.5 29 H28" fill="none" stroke="#2FBF71"/></g><g data-part="go"><path d="M18 9.5 L22.5 14 L31 5" fill="none" stroke="#2FBF71"/></g></g></svg>`,
  parts: {flapL: null, flapR: null, go: null},
  motion: [{verb: "light", sfx: "beep", glow: "go", hold: 900}, {verb: "slide", part: "flapL", by: [-7, 0], hold: 420, material: "whoosh", delay: 220}, {verb: "slide", part: "flapR", by: [7, 0], hold: 420, material: "none", delay: 220}],
};
