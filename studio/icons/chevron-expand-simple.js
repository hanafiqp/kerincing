// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevron-expand-simple",
  label: "Expand simple",
  group: "Arrows & navigation",
  story: "Chevrons spring apart, then close",
  color: "#F06595",
  simple: "chevron-expand",
  line: `<g data-part="up"><path class="liq" d="M38.87 18.36 L26.14 11.21 Q25.14 10.65 24 10.65 Q22.86 10.65 21.86 11.21 L9.13 18.36"/></g><g data-part="down"><path class="liq" d="M9.13 29.64 L21.86 36.79 Q22.86 37.35 24 37.35 Q25.14 37.35 26.14 36.79 L38.87 29.64"/></g>`,
  glyph: `<g data-part="up"><path class="i o" d="M38.87 18.36 L26.14 11.21 Q25.14 10.65 24 10.65 Q22.86 10.65 21.86 11.21 L9.13 18.36"/></g><g data-part="down"><path class="i o" d="M9.13 29.64 L21.86 36.79 Q22.86 37.35 24 37.35 Q25.14 37.35 26.14 36.79 L38.87 29.64"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="up"><path d="M38.87 18.36 L26.14 11.21 Q25.14 10.65 24 10.65 Q22.86 10.65 21.86 11.21 L9.13 18.36" fill="none" stroke="#F06595" stroke-width="4.8"/></g><g data-part="down"><path d="M9.13 29.64 L21.86 36.79 Q22.86 37.35 24 37.35 Q25.14 37.35 26.14 36.79 L38.87 29.64" fill="none" stroke="#F06595" stroke-width="4.8"/></g></g></svg>`,
  parts: {up: null, down: null},
  motion: [{verb: "slide", part: "up", by: [0, -3], hold: 260, material: "switch", sfx: "grow"}, {verb: "slide", part: "down", by: [0, 3], hold: 260, material: "switch", sfx: "none"}],
};
