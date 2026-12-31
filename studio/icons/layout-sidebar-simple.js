// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-sidebar-simple",
  label: "Sidebar layout simple",
  group: "Layout",
  story: "Slides out and back",
  color: "#8B5CF6",
  accent: "#FF9AC1",
  body: "ui",
  size: 1,
  simple: "layout-sidebar",
  line: `<path class="s" d="M11.5 7.5 H36.5 A6 6 0 0 1 42.5 13.5 V34.5 A6 6 0 0 1 36.5 40.5 H11.5 A6 6 0 0 1 5.5 34.5 V13.5 A6 6 0 0 1 11.5 7.5 Z"/><g data-part="side"><path d="M18 7.5 V40.5"/></g>`,
  glyph: `<path class="b" d="M11.5 7.5 H36.5 A6 6 0 0 1 42.5 13.5 V34.5 A6 6 0 0 1 36.5 40.5 H11.5 A6 6 0 0 1 5.5 34.5 V13.5 A6 6 0 0 1 11.5 7.5 Z"/><g data-part="side"><path class="ko i" d="M18 7.5 V40.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11.5 7.5 H36.5 A6 6 0 0 1 42.5 13.5 V34.5 A6 6 0 0 1 36.5 40.5 H11.5 A6 6 0 0 1 5.5 34.5 V13.5 A6 6 0 0 1 11.5 7.5 Z" fill="#8B5CF6" stroke="#8B5CF6"/><g data-part="side"><path d="M18 7.5 V40.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {side: null},
  motion: [{verb: "slide", part: "side", by: [-4, 0], hold: 260, sfx: "latch"}],
};
