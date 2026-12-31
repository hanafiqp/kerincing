// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "sigma-simple",
  label: "Sigma simple",
  group: "Basics",
  story: "Adds it all up",
  color: "#5865F2",
  body: "ui",
  size: 0.8,
  simple: "sigma",
  line: `<g data-part="sign"><path class="liq" d="M38.4 13 L38.4 7.6 L10.4 7.6 L25 24 L10.4 40.4 L38.4 40.4 L38.4 35"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M38.4 13 L38.4 7.6 L10.4 7.6 L25 24 L10.4 40.4 L38.4 40.4 L38.4 35"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M38.4 13 L38.4 7.6 L10.4 7.6 L25 24 L10.4 40.4 L38.4 40.4 L38.4 35" fill="none" stroke="#5865F2" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "pop", scale: 1.14, sfx: "greek"}],
};
