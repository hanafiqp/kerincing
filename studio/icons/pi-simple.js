// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pi-simple",
  label: "Pi simple",
  group: "Basics",
  story: "Rolls like a circle",
  color: "#8B6CFF",
  body: "ui",
  size: 0.8,
  simple: "pi",
  line: `<g data-part="sign"><path class="liq" d="M5.6 9.8 L42.4 9.8 M16.4 12 L15.4 30 L10.4 40.6 M31.4 12 L31.4 35 L40.4 39.8"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M5.6 9.8 L42.4 9.8"/><path class="i o" d="M16.4 12 L15.4 30 L10.4 40.6"/><path class="i o" d="M31.4 12 L31.4 35 L40.4 39.8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M5.6 9.8 L42.4 9.8" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M16.4 12 L15.4 30 L10.4 40.6" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M31.4 12 L31.4 35 L40.4 39.8" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "ring", pivot: [24, 24], amp: 11, cycles: 2, tone: "none", sfx: "greek"}],
};
