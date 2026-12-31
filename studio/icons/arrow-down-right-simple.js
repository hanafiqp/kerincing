// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-down-right-simple",
  label: "Arrow down right simple",
  group: "Basic arrows",
  story: "Arrow darts to the corner",
  color: "#5B6CFF",
  body: "ui",
  size: 0.8,
  simple: "arrow-down-right",
  line: `<g data-part="arrow"><path class="liq" d="M8 8 L39.87 39.87 M21.54 39.87 L39.87 39.87 L39.87 21.54"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M8 8 L39.87 39.87"/><path class="i o" d="M21.54 39.87 L39.87 39.87 L39.87 21.54"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M8 8 L39.87 39.87" fill="none" stroke="#5B6CFF" stroke-width="4.8"/><path d="M21.54 39.87 L39.87 39.87 L39.87 21.54" fill="none" stroke="#5B6CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [3, 3], hold: 120, sfx: "fall"}],
};
