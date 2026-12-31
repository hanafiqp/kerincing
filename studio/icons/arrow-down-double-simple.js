// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-down-double-simple",
  label: "Arrow down double simple",
  group: "Arrow ways",
  story: "Two heads push down",
  color: "#FF8A3D",
  body: "ui",
  size: 0.8,
  simple: "arrow-down-double",
  line: `<g data-part="arrow"><path class="liq" d="M24 4 L24 41 M38 29 L24 42.6 L10 29 M38 16 L25.43 28.21 Q24 29.6 22.57 28.21 L10 16"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M24 4 L24 41"/><path class="i o" d="M38 29 L24 42.6 L10 29"/><path class="i o" d="M38 16 L25.43 28.21 Q24 29.6 22.57 28.21 L10 16"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M24 4 L24 41" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M38 29 L24 42.6 L10 29" fill="none" stroke="#FF8A3D" stroke-width="4.8"/><path d="M38 16 L25.43 28.21 Q24 29.6 22.57 28.21 L10 16" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [0, 3.6], hold: 120, sfx: "leapdown", beats: 2}],
};
