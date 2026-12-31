// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrows-left-simple",
  label: "Arrows left simple",
  group: "Arrow ways",
  story: "Two arrows race left",
  color: "#FFB21F",
  body: "ui",
  size: 0.8,
  simple: "arrows-left",
  line: `<g data-part="a"><path class="liq" d="M44 35 L6.6 35 M17.16 24.44 L6.6 35 L17.16 45.56"/></g><g data-part="b"><path class="liq" d="M44 13 L6.6 13 M17.16 2.44 L6.6 13 L17.16 23.56"/></g>`,
  glyph: `<g data-part="a"><path class="i o" d="M44 35 L6.6 35"/><path class="i o" d="M17.16 24.44 L6.6 35 L17.16 45.56"/></g><g data-part="b"><path class="i o" d="M44 13 L6.6 13"/><path class="i o" d="M17.16 2.44 L6.6 13 L17.16 23.56"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="a"><path d="M44 35 L6.6 35" fill="none" stroke="#FFB21F" stroke-width="4.8"/><path d="M17.16 24.44 L6.6 35 L17.16 45.56" fill="none" stroke="#FFB21F" stroke-width="4.8"/></g><g data-part="b"><path d="M44 13 L6.6 13" fill="none" stroke="#FFB21F" stroke-width="4.8"/><path d="M17.16 2.44 L6.6 13 L17.16 23.56" fill="none" stroke="#FFB21F" stroke-width="4.8"/></g></g></svg>`,
  parts: {a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [-3.4, 0], hold: 60, sfx: "glide"}, {verb: "slide", part: "b", by: [-3.4, 0], hold: 60, delay: 110, sfx: "none"}],
};
