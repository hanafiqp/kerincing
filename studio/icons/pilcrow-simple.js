// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pilcrow-simple",
  label: "Pilcrow simple",
  group: "Basics",
  story: "Starts a new paragraph",
  color: "#5865F2",
  body: "ui",
  size: 0.8,
  simple: "pilcrow",
  line: `<g data-part="sign"><path class="liq" d="M24.5 41 V7 M35 41 V7 M41 7 H18.4 A9.4 9.4 0 0 0 18.4 25.8 H24.5"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M24.5 41 V7"/><path class="i o" d="M35 41 V7"/><path class="i o" d="M41 7 H18.4 A9.4 9.4 0 0 0 18.4 25.8 H24.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M24.5 41 V7" fill="none" stroke="#5865F2" stroke-width="4.8"/><path d="M35 41 V7" fill="none" stroke="#5865F2" stroke-width="4.8"/><path d="M41 7 H18.4 A9.4 9.4 0 0 0 18.4 25.8 H24.5" fill="none" stroke="#5865F2" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "slide", by: [3.4, 0], hold: 60, sfx: "key"}],
};
