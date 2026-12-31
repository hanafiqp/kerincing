// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "external-link-simple",
  label: "External link simple",
  group: "Arrows & navigation",
  story: "Arrow shoots out of the open box",
  color: "#5B6CFF",
  simple: "external-link",
  line: `<path class="liq" d="M20 10 H12 A5 5 0 0 0 7 15 V36 A5 5 0 0 0 12 41 H33 A5 5 0 0 0 38 36 V28"/><g data-part="arrow"><path class="liq" d="M22 26 L41 7 M28.5 7 H41 V19.5"/></g>`,
  glyph: `<path class="i o" d="M20 10 H12 A5 5 0 0 0 7 15 V36 A5 5 0 0 0 12 41 H33 A5 5 0 0 0 38 36 V28"/><g data-part="arrow"><path class="i o" d="M22 26 L41 7"/><path class="i o" d="M28.5 7 H41 V19.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M20 10 H12 A5 5 0 0 0 7 15 V36 A5 5 0 0 0 12 41 H33 A5 5 0 0 0 38 36 V28" fill="none" stroke="#5B6CFF" stroke-width="4.8"/><g data-part="arrow"><path d="M22 26 L41 7" fill="none" stroke="#5B6CFF" stroke-width="4.8"/><path d="M28.5 7 H41 V19.5" fill="none" stroke="#5B6CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [3, -3], hold: 280, material: "whoosh", sfx: "rise"}],
};
