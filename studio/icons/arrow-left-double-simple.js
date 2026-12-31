// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-left-double-simple",
  label: "Arrow left double simple",
  group: "Arrow ways",
  story: "Two heads push left",
  color: "#FFB21F",
  body: "ui",
  size: 0.8,
  simple: "arrow-left-double",
  line: `<g data-part="arrow"><path class="liq" d="M44 24 L7 24 M19 38 L5.4 24 L19 10 M32 38 L19.79 25.43 Q18.4 24 19.79 22.57 L32 10"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M44 24 L7 24"/><path class="i o" d="M19 38 L5.4 24 L19 10"/><path class="i o" d="M32 38 L19.79 25.43 Q18.4 24 19.79 22.57 L32 10"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M44 24 L7 24" fill="none" stroke="#FFB21F" stroke-width="4.8"/><path d="M19 38 L5.4 24 L19 10" fill="none" stroke="#FFB21F" stroke-width="4.8"/><path d="M32 38 L19.79 25.43 Q18.4 24 19.79 22.57 L32 10" fill="none" stroke="#FFB21F" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [-3.6, 0], hold: 120, sfx: "leap", beats: 2}],
};
