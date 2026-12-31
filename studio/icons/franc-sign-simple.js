// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "franc-sign-simple",
  label: "Franc sign simple",
  group: "Currencies",
  story: "Counts out loud",
  color: "#8B6CFF",
  body: "ui",
  size: 0.35,
  simple: "franc-sign",
  line: `<g data-part="sign"><path class="liq" d="M35 7.4 L16 7.4 L16 43 M16 23 L31 23 M7.4 33.4 L27 33.4"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M35 7.4 L16 7.4 L16 43"/><path class="i o" d="M16 23 L31 23"/><path class="i o" d="M7.4 33.4 L27 33.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M35 7.4 L16 7.4 L16 43" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M16 23 L31 23" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M7.4 33.4 L27 33.4" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{part: "sign", verb: "slide", by: [0, -3.4], hold: 40, sfx: "beep"}],
};
