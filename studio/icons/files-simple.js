// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "files-simple",
  label: "Files simple",
  group: "File actions",
  story: "Back page slides out and in",
  color: "#4D8BF5",
  accent: "#FFC83D",
  body: "paper",
  size: 1.1,
  simple: "files",
  line: `<g data-part="front"><path class="s" d="M31 5 H20 A5 5 0 0 0 15 10 V29 A5 5 0 0 0 20 34 H37 A5 5 0 0 0 42 29 V16 Z"/><path d="M31 5 V16 H42"/></g><g data-part="back"><path d="M6.5 15 V37.5 A5 5 0 0 0 11.5 42.5 H29"/></g>`,
  glyph: `<g data-part="front"><path class="b" d="M31 5 H20 A5 5 0 0 0 15 10 V29 A5 5 0 0 0 20 34 H37 A5 5 0 0 0 42 29 V16 Z"/><path class="ko i" d="M31 5 V16 H42"/></g><g data-part="back"><path class="i" d="M6.5 15 V37.5 A5 5 0 0 0 11.5 42.5 H29"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="front"><path d="M31 5 H20 A5 5 0 0 0 15 10 V29 A5 5 0 0 0 20 34 H37 A5 5 0 0 0 42 29 V16 Z" fill="#4D8BF5" stroke="#4D8BF5"/><path d="M31 5 V16 H42" fill="none" stroke="#fff"/></g><g data-part="back"><path d="M6.5 15 V37.5 A5 5 0 0 0 11.5 42.5 H29" fill="none" stroke="#4D8BF5"/></g></g></svg>`,
  parts: {front: null, back: null},
  motion: [{verb: "slide", part: "back", by: [-1.5, 1], hold: 160, material: "paper"}, {verb: "slide", part: "front", by: [1.6, -1.2], hold: 120, delay: 60, sfx: "none"}],
};
