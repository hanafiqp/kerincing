// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "search-simple",
  label: "Search simple",
  group: "Interface",
  story: "Magnifier swings round, glass glints",
  color: "#2F9BFF",
  simple: "search",
  line: `<g data-part="glass"><path class="liq" d="M35.5 21 A14.5 14.5 0 0 1 21 35.5 A14.5 14.5 0 0 1 6.5 21 A14.5 14.5 0 0 1 21 6.5 A14.5 14.5 0 0 1 35.5 21 Z"/><path class="liq" d="M31.5 31.5 L42 42"/></g>`,
  glyph: `<g data-part="glass"><path class="i o" d="M35.5 21 A14.5 14.5 0 0 1 21 35.5 A14.5 14.5 0 0 1 6.5 21 A14.5 14.5 0 0 1 21 6.5 A14.5 14.5 0 0 1 35.5 21 Z"/><path class="i o" d="M31.5 31.5 L42 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="glass"><path d="M35.5 21 A14.5 14.5 0 0 1 21 35.5 A14.5 14.5 0 0 1 6.5 21 A14.5 14.5 0 0 1 21 6.5 A14.5 14.5 0 0 1 35.5 21 Z" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M31.5 31.5 L42 42" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {glass: null},
  motion: [{verb: "ring", sfx: "look", part: "glass", pivot: [41, 41], style: "swing", amp: 9, cycles: 2, tone: "none"}],
};
