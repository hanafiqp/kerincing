// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "dollar-sign-simple",
  label: "Dollar sign simple",
  group: "Basics",
  story: "Flips like a coin",
  color: "#2FC274",
  body: "ui",
  size: 0.4,
  simple: "dollar-sign",
  line: `<g data-part="sign"><path class="liq" d="M34.5 16 C33 11.8 29 9.5 24 9.5 C17.5 9.5 13.5 12.4 13.5 16.7 C13.5 26.6 35 21.4 35 31.2 C35 35.8 30.5 38.5 24 38.5 C18.5 38.5 14.4 36 13 31.8 M24 4 L24 9.5 M24 38.5 L24 44"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M34.5 16 C33 11.8 29 9.5 24 9.5 C17.5 9.5 13.5 12.4 13.5 16.7 C13.5 26.6 35 21.4 35 31.2 C35 35.8 30.5 38.5 24 38.5 C18.5 38.5 14.4 36 13 31.8"/><path class="i o" d="M24 4 L24 9.5"/><path class="i o" d="M24 38.5 L24 44"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M34.5 16 C33 11.8 29 9.5 24 9.5 C17.5 9.5 13.5 12.4 13.5 16.7 C13.5 26.6 35 21.4 35 31.2 C35 35.8 30.5 38.5 24 38.5 C18.5 38.5 14.4 36 13 31.8" fill="none" stroke="#2FC274" stroke-width="4.8"/><path d="M24 4 L24 9.5" fill="none" stroke="#2FC274" stroke-width="4.8"/><path d="M24 38.5 L24 44" fill="none" stroke="#2FC274" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{verb: "pop", part: "sign", scale: 1.16, sfx: "coin", sfxAt: 0}],
};
