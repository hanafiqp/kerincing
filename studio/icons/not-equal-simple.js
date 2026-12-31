// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "not-equal-simple",
  label: "Not equal simple",
  group: "Basics",
  story: "Shakes its head: not the same",
  color: "#FF5263",
  body: "ui",
  size: 0.8,
  simple: "not-equal",
  line: `<g data-part="sign"><path class="liq" d="M6.5 16.7 H41.5 M6.5 31.3 H41.5 M31.6 5.6 L16.4 42.4"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M6.5 16.7 H41.5"/><path class="i o" d="M6.5 31.3 H41.5"/><path class="i o" d="M31.6 5.6 L16.4 42.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M6.5 16.7 H41.5" fill="none" stroke="#FF5263" stroke-width="4.8"/><path d="M6.5 31.3 H41.5" fill="none" stroke="#FF5263" stroke-width="4.8"/><path d="M31.6 5.6 L16.4 42.4" fill="none" stroke="#FF5263" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "ring", pivot: [24, 24], amp: 9, cycles: 4, tone: "none", sfx: "clash", style: "rattle"}],
};
