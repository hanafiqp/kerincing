// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "plus-simple",
  label: "Plus simple",
  group: "Basics",
  story: "Spins once and clicks into place",
  color: "#5B7CFF",
  body: "ui",
  size: 0.8,
  simple: "plus",
  line: `<g data-part="sign"><path class="liq" d="M42.1 24 L5.9 24 M24 42.1 L24 5.9"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M42.1 24 L5.9 24"/><path class="i o" d="M24 42.1 L24 5.9"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M42.1 24 L5.9 24" fill="none" stroke="#5B7CFF" stroke-width="4.8"/><path d="M24 42.1 L24 5.9" fill="none" stroke="#5B7CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{verb: "spin", part: "sign", pivot: [24, 24], turns: 1, duration: 560, sfx: "add"}],
};
