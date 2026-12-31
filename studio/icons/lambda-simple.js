// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "lambda-simple",
  label: "Lambda simple",
  group: "Math",
  story: "Leans on one leg",
  color: "#FF8A2B",
  body: "ui",
  size: 0.6,
  simple: "lambda",
  line: `<g data-part="sign"><path class="liq" d="M11 6.6 L17 6.6 L38 42 M23.6 18.6 L10.6 42"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M11 6.6 L17 6.6 L38 42"/><path class="i o" d="M23.6 18.6 L10.6 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M11 6.6 L17 6.6 L38 42" fill="none" stroke="#FF8A2B" stroke-width="4.8"/><path d="M23.6 18.6 L10.6 42" fill="none" stroke="#FF8A2B" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "ring", pivot: [24, 24], amp: 9, cycles: 2, tone: "none", sfx: "greek"}],
};
