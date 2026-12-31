// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "won-sign-simple",
  label: "Won sign simple",
  group: "Currencies",
  story: "Shakes like loose change",
  color: "#3F7BFF",
  body: "ui",
  size: 0.35,
  simple: "won-sign",
  line: `<g data-part="sign"><path class="liq" d="M6.6 6.6 L15 41 L24 13 L33 41 L41.4 6.6 M3.6 20.4 L44.4 20.4 M3.6 29.4 L44.4 29.4"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M6.6 6.6 L15 41 L24 13 L33 41 L41.4 6.6"/><path class="i o" d="M3.6 20.4 L44.4 20.4"/><path class="i o" d="M3.6 29.4 L44.4 29.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M6.6 6.6 L15 41 L24 13 L33 41 L41.4 6.6" fill="none" stroke="#3F7BFF" stroke-width="4.8"/><path d="M3.6 20.4 L44.4 20.4" fill="none" stroke="#3F7BFF" stroke-width="4.8"/><path d="M3.6 29.4 L44.4 29.4" fill="none" stroke="#3F7BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "ring", pivot: [24, 24], amp: 7, cycles: 2, tone: "none", sfx: "rattle", style: "rattle"}],
};
