// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "signpost-simple",
  label: "Signpost simple",
  group: "Maps & places",
  story: "Arrow boards flip to point the other way",
  color: "#2FBF71",
  accent: "#C98A4B",
  simple: "signpost",
  line: `<g data-part="down"><path class="s" d="M38 25 H13.5 L7 31.2 L13.5 37.5 H38 Z"/></g><g data-part="up"><path class="s" d="M10 7 H34.5 L41 13.2 L34.5 19.5 H10 Z"/></g><path d="M24 19.5 V25 M24 37.5 V43.5"/>`,
  glyph: `<g data-part="down"><path class="b" d="M38 25 H13.5 L7 31.2 L13.5 37.5 H38 Z"/></g><g data-part="up"><path class="b" d="M10 7 H34.5 L41 13.2 L34.5 19.5 H10 Z"/></g><path class="i" d="M24 19.5 V25"/><path class="i" d="M24 37.5 V43.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="down"><path d="M38 25 H13.5 L7 31.2 L13.5 37.5 H38 Z" fill="#2FBF71" stroke="#2FBF71"/></g><g data-part="up"><path d="M10 7 H34.5 L41 13.2 L34.5 19.5 H10 Z" fill="#2FBF71" stroke="#2FBF71"/></g><path d="M24 19.5 V25" fill="none" stroke="#2FBF71"/><path d="M24 37.5 V43.5" fill="none" stroke="#2FBF71"/></g></svg>`,
  parts: {down: null, up: null},
  motion: [{verb: "open", part: "up", hinge: [24, 14.5], mode: "fold", axis: "x", fold: -1, hold: 450, material: "hard", sfx: "swoosh"}, {verb: "open", part: "down", hinge: [24, 26.5], mode: "fold", axis: "x", fold: -1, hold: 450, material: "hard", sfx: "none", delay: 160}],
};
