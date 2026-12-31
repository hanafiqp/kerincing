// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "minimize-simple",
  label: "Minimize simple",
  group: "Cursors & actions",
  story: "Arrows pull in to the middle",
  color: "#FF8A3D",
  body: "ui",
  size: 0.7,
  simple: "minimize",
  line: `<g data-part="up"><path class="liq" d="M41.5 6.5 L28 20 M28 8.5 V20 H39.5"/></g><g data-part="down"><path class="liq" d="M6.5 41.5 L20 28 M8.5 28 H20 V39.5"/></g>`,
  glyph: `<g data-part="up"><path class="i o" d="M41.5 6.5 L28 20"/><path class="i o" d="M28 8.5 V20 H39.5"/></g><g data-part="down"><path class="i o" d="M6.5 41.5 L20 28"/><path class="i o" d="M8.5 28 H20 V39.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="up"><path d="M41.5 6.5 L28 20" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M28 8.5 V20 H39.5" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g><g data-part="down"><path d="M6.5 41.5 L20 28" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M8.5 28 H20 V39.5" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {up: null, down: null},
  motion: [{verb: "slide", sfx: "shrink", part: "up", by: [-2, 2], hold: 180, material: "switch"}, {verb: "slide", sfx: "none", part: "down", by: [2, -2], hold: 180, material: "switch"}],
};
