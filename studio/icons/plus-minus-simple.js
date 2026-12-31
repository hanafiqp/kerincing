// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "plus-minus-simple",
  label: "Plus minus simple",
  group: "Basics",
  story: "Give or take a little",
  color: "#8B6CFF",
  body: "ui",
  size: 0.8,
  simple: "plus-minus",
  line: `<g data-part="sign"><path class="liq" d="M24 5 V27.8 M12.6 16.4 H35.4 M10 39 H38"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M24 5 V27.8"/><path class="i o" d="M12.6 16.4 H35.4"/><path class="i o" d="M10 39 H38"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M24 5 V27.8" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M12.6 16.4 H35.4" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M10 39 H38" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "pop", scale: 1.14, sfx: "updown"}],
};
