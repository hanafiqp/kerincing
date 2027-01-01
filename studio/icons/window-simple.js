// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "window-simple",
  label: "Window simple",
  group: "Room",
  story: "Lower sash slides up, air comes in",
  color: "#5BAE5B",
  simple: "window",
  line: `<path class="s" d="M11 4.5 H37 A4 4 0 0 1 41 8.5 V39.5 A4 4 0 0 1 37 43.5 H11 A4 4 0 0 1 7 39.5 V8.5 A4 4 0 0 1 11 4.5 Z"/><path d="M24 4.5 V24"/><g data-part="lowerSash"><path d="M7 24 H41 M24 24 V43.5"/></g>`,
  glyph: `<path class="b" d="M11 4.5 H37 A4 4 0 0 1 41 8.5 V39.5 A4 4 0 0 1 37 43.5 H11 A4 4 0 0 1 7 39.5 V8.5 A4 4 0 0 1 11 4.5 Z"/><g data-part="lowerSash"><path class="ko i" d="M7 24 H41"/><path class="ko i" d="M24 24 V43.5"/></g><path class="ko i" d="M24 4.5 V24"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 4.5 H37 A4 4 0 0 1 41 8.5 V39.5 A4 4 0 0 1 37 43.5 H11 A4 4 0 0 1 7 39.5 V8.5 A4 4 0 0 1 11 4.5 Z" fill="#5BAE5B" stroke="#5BAE5B"/><g data-part="lowerSash"><path d="M7 24 H41" fill="none" stroke="#fff"/><path d="M24 24 V43.5" fill="none" stroke="#fff"/></g><path d="M24 4.5 V24" fill="none" stroke="#fff"/></g></svg>`,
  parts: {lowerSash: null},
  motion: [{verb: "slide", part: "lowerSash", by: [0, -12], hold: 600, material: "drawer"}],
};
