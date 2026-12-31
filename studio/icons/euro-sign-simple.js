// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "euro-sign-simple",
  label: "Euro sign simple",
  group: "Basics",
  story: "Spins like a coin",
  color: "#3F9BFF",
  body: "ui",
  size: 0.4,
  simple: "euro-sign",
  line: `<g data-part="sign"><path class="liq" d="M39 12.2 A17.3 17.3 0 1 0 39 35.8 M5 20 H26 M5 28 H24"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M39 12.2 A17.3 17.3 0 1 0 39 35.8"/><path class="i o" d="M5 20 H26"/><path class="i o" d="M5 28 H24"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M39 12.2 A17.3 17.3 0 1 0 39 35.8" fill="none" stroke="#3F9BFF" stroke-width="4.8"/><path d="M5 20 H26" fill="none" stroke="#3F9BFF" stroke-width="4.8"/><path d="M5 28 H24" fill="none" stroke="#3F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "spin", pivot: [24, 24], turns: 1, duration: 800, sfx: "coin", sfxAt: 0}],
};
