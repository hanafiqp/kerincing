// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "yen-sign-simple",
  label: "Yen sign simple",
  group: "Basics",
  story: "Pays with a coin",
  color: "#FF5263",
  body: "ui",
  size: 0.4,
  simple: "yen-sign",
  line: `<g data-part="sign"><path class="liq" d="M8.8 5.8 L24 23.4 L39.2 5.8 M24 22 L24 43 M11.6 26.4 L36.4 26.4 M11.6 35 L36.4 35"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M8.8 5.8 L24 23.4 L39.2 5.8"/><path class="i o" d="M24 22 L24 43"/><path class="i o" d="M11.6 26.4 L36.4 26.4"/><path class="i o" d="M11.6 35 L36.4 35"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M8.8 5.8 L24 23.4 L39.2 5.8" fill="none" stroke="#FF5263" stroke-width="4.8"/><path d="M24 22 L24 43" fill="none" stroke="#FF5263" stroke-width="4.8"/><path d="M11.6 26.4 L36.4 26.4" fill="none" stroke="#FF5263" stroke-width="4.8"/><path d="M11.6 35 L36.4 35" fill="none" stroke="#FF5263" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "press", depth: 2, sfx: "coin", sfxAt: 0}],
};
