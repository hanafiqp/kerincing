// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "slash-simple",
  label: "Slash simple",
  group: "Basics",
  story: "Cuts across",
  color: "#FF6FA5",
  body: "ui",
  size: 0.8,
  simple: "slash",
  line: `<g data-part="sign"><path class="liq" d="M13 41 L35 7"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M13 41 L35 7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M13 41 L35 7" fill="none" stroke="#FF6FA5" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{verb: "ring", part: "sign", pivot: [24, 24], amp: 16, cycles: 2, tone: "none", sfx: "swipe"}],
};
