// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-left-right-simple",
  label: "Arrow left right simple",
  group: "Chevrons & corners",
  story: "Two arrows pass each other and return",
  color: "#2F9BFF",
  body: "ui",
  size: 1.5,
  simple: "arrow-left-right",
  line: `<g data-part="left"><path class="liq" d="M7.44 14.2 L40.7 14.2 M15.74 6.04 L7.44 14.2 L15.74 22.36"/></g><g data-part="right"><path class="liq" d="M40.56 33.8 L7.3 33.8 M32.26 41.96 L40.56 33.8 L32.26 25.64"/></g>`,
  glyph: `<g data-part="left"><path class="i o" d="M7.44 14.2 L40.7 14.2"/><path class="i o" d="M15.74 6.04 L7.44 14.2 L15.74 22.36"/></g><g data-part="right"><path class="i o" d="M40.56 33.8 L7.3 33.8"/><path class="i o" d="M32.26 41.96 L40.56 33.8 L32.26 25.64"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="left"><path d="M7.44 14.2 L40.7 14.2" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M15.74 6.04 L7.44 14.2 L15.74 22.36" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="right"><path d="M40.56 33.8 L7.3 33.8" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M32.26 41.96 L40.56 33.8 L32.26 25.64" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {left: null, right: null},
  motion: [{verb: "slide", part: "left", by: [-3, 0], hold: 240, material: "whoosh", sfx: "swap"}, {verb: "slide", part: "right", by: [3, 0], hold: 240, material: "whoosh", delay: 120, sfx: "none"}],
};
