// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "x-simple",
  label: "X simple",
  group: "Basics",
  story: "Shakes its head",
  color: "#FF5263",
  body: "ui",
  size: 0.7,
  simple: "x",
  line: `<g data-part="sign"><path class="liq" d="M38.21 38.21 L9.79 9.79 M9.79 38.21 L38.21 9.79"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M38.21 38.21 L9.79 9.79"/><path class="i o" d="M9.79 38.21 L38.21 9.79"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M38.21 38.21 L9.79 9.79" fill="none" stroke="#FF5263" stroke-width="4.8"/><path d="M9.79 38.21 L38.21 9.79" fill="none" stroke="#FF5263" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{verb: "ring", part: "sign", pivot: [24, 24], style: "rattle", amp: 15, cycles: 3, tone: "none", sfx: "deny"}],
};
