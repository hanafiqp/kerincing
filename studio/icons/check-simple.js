// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "check-simple",
  label: "Check simple",
  group: "Basics",
  story: "Lands with a cheer",
  color: "#2FC274",
  body: "ui",
  size: 0.9,
  simple: "check",
  line: `<g data-part="sign"><path class="liq" d="M7 25.6 L18.6 36.4 L41 12.6"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M7 25.6 L18.6 36.4 L41 12.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M7 25.6 L18.6 36.4 L41 12.6" fill="none" stroke="#2FC274" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{verb: "pop", part: "sign", scale: 1.2, sfx: "success"}],
};
