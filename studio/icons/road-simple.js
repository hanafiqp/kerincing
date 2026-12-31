// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "road-simple",
  label: "Road simple",
  group: "Parks & fairs",
  story: "Lines rush by",
  color: "#7C8DB5",
  body: "stone",
  size: 3,
  simple: "road",
  line: `<g data-part="road"><path class="liq" d="M16.5 6 L6 42 M31.5 6 L42 42"/></g><g data-part="lines"><path class="liq" d="M24 7 V11.5 M24 20 V26 M24 35 V41"/></g>`,
  glyph: `<g data-part="road"><path class="i o" d="M16.5 6 L6 42"/><path class="i o" d="M31.5 6 L42 42"/></g><g data-part="lines"><path class="i o" d="M24 7 V11.5"/><path class="i o" d="M24 20 V26"/><path class="i o" d="M24 35 V41"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="road"><path d="M16.5 6 L6 42" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M31.5 6 L42 42" fill="none" stroke="#7C8DB5" stroke-width="4.8"/></g><g data-part="lines"><path d="M24 7 V11.5" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M24 20 V26" fill="none" stroke="#7C8DB5" stroke-width="4.8"/><path d="M24 35 V41" fill="none" stroke="#7C8DB5" stroke-width="4.8"/></g></g></svg>`,
  parts: {road: null, lines: null},
  motion: [{verb: "slide", part: "lines", by: [0, 3], hold: 50, sfx: "engine"}],
};
