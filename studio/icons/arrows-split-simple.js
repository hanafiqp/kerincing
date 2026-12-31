// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrows-split-simple",
  label: "Arrows split simple",
  group: "Chevrons & corners",
  story: "One path springs into two arrows",
  color: "#16C2B0",
  body: "ui",
  size: 0.9,
  simple: "arrows-split",
  line: `<g data-part="fork"><path class="liq" d="M24 42.5 V28 L6.5 8 M6 19.5 V7.5 H18 M24 28 L41.5 8 M42 19.5 V7.5 H30"/></g>`,
  glyph: `<g data-part="fork"><path class="i o" d="M24 42.5 V28 L6.5 8"/><path class="i o" d="M6 19.5 V7.5 H18"/><path class="i o" d="M24 28 L41.5 8"/><path class="i o" d="M42 19.5 V7.5 H30"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="fork"><path d="M24 42.5 V28 L6.5 8" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M6 19.5 V7.5 H18" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M24 28 L41.5 8" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M42 19.5 V7.5 H30" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g></g></svg>`,
  parts: {fork: null},
  motion: [{verb: "pop", part: "fork", scale: 1.1, origin: "50% 100%", tone: "none", sfx: "split"}],
};
