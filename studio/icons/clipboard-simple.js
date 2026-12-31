// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clipboard-simple",
  label: "Clipboard simple",
  group: "Front desk",
  story: "Slides out and back",
  color: "#1FA5A5",
  simple: "clipboard",
  line: `<g data-part="sheet"><path class="s" d="M17 9 H14 A5 5 0 0 0 9 14 V37 A5 5 0 0 0 14 42 H34 A5 5 0 0 0 39 37 V14 A5 5 0 0 0 34 9 H31"/></g><g data-part="clip"><path class="s" d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z"/></g>`,
  glyph: `<g data-part="sheet"><path class="b" d="M17 9 H14 A5 5 0 0 0 9 14 V37 A5 5 0 0 0 14 42 H34 A5 5 0 0 0 39 37 V14 A5 5 0 0 0 34 9 H31"/></g><g data-part="clip"><path class="gap b" d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z"/><path class="b" d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sheet"><path d="M17 9 H14 A5 5 0 0 0 9 14 V37 A5 5 0 0 0 14 42 H34 A5 5 0 0 0 39 37 V14 A5 5 0 0 0 34 9 H31" fill="#1FA5A5" stroke="#1FA5A5"/></g><g data-part="clip"><path d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z" fill="#1FA5A5" stroke="#1FA5A5"/></g></g></svg>`,
  parts: {sheet: null, clip: null},
  motion: [{verb: "slide", part: "clip", by: [0, -2], hold: 220, material: "stapler"}],
};
