// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sort-descending-simple",
  label: "Sort descending simple",
  group: "Basic arrows",
  story: "Lines line up from long to short",
  color: "#FF8A3D",
  body: "ui",
  size: 0.8,
  simple: "sort-descending",
  line: `<g data-part="row1"><path class="liq" d="M23.9 9.6 H43.3"/></g><g data-part="row2"><path class="liq" d="M23.9 24 H37.3"/></g><g data-part="row3"><path class="liq" d="M23.9 38.4 H31.3"/></g><g data-part="arrow"><path class="liq" d="M11 6.3 V41.4 M3.8 34.2 L11 41.4 L18.2 34.2"/></g>`,
  glyph: `<g data-part="row1"><path class="i o" d="M23.9 9.6 H43.3"/></g><g data-part="row2"><path class="i o" d="M23.9 24 H37.3"/></g><g data-part="row3"><path class="i o" d="M23.9 38.4 H31.3"/></g><g data-part="arrow"><path class="i o" d="M11 6.3 V41.4"/><path class="i o" d="M3.8 34.2 L11 41.4 L18.2 34.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="row1"><path d="M23.9 9.6 H43.3" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g><g data-part="row2"><path d="M23.9 24 H37.3" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g><g data-part="row3"><path d="M23.9 38.4 H31.3" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g><g data-part="arrow"><path d="M11 6.3 V41.4" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M3.8 34.2 L11 41.4 L18.2 34.2" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {row1: null, row2: null, row3: null, arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [0, 3], hold: 120, material: "whoosh", sfx: "countdown"}, {verb: "slide", part: "row1", by: [2.6, 0], hold: 30, delay: 80, sfx: "none"}, {verb: "slide", part: "row2", by: [2.6, 0], hold: 30, delay: 160, sfx: "none"}, {verb: "slide", part: "row3", by: [2.6, 0], hold: 30, delay: 240, sfx: "none"}],
};
