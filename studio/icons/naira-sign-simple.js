// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "naira-sign-simple",
  label: "Naira sign simple",
  group: "Currencies",
  story: "Flips twice",
  color: "#16A864",
  body: "ui",
  size: 0.35,
  simple: "naira-sign",
  line: `<g data-part="sign"><path class="liq" d="M12.6 42.6 L12.6 5.4 L35.4 42.6 L35.4 5.4 M4.4 19 L43.6 19 M4.4 28.6 L43.6 28.6"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M12.6 42.6 L12.6 5.4 L35.4 42.6 L35.4 5.4"/><path class="i o" d="M4.4 19 L43.6 19"/><path class="i o" d="M4.4 28.6 L43.6 28.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M12.6 42.6 L12.6 5.4 L35.4 42.6 L35.4 5.4" fill="none" stroke="#16A864" stroke-width="4.8"/><path d="M4.4 19 L43.6 19" fill="none" stroke="#16A864" stroke-width="4.8"/><path d="M4.4 28.6 L43.6 28.6" fill="none" stroke="#16A864" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "spin", pivot: [24, 24], turns: 1, duration: 700, sfx: "clink"}],
};
