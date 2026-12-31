// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "infinity-simple",
  label: "Infinity simple",
  group: "Basics",
  story: "Rocks round and round",
  color: "#7A6BFF",
  body: "ui",
  size: 1.3,
  simple: "infinity",
  line: `<g data-part="sign"><path class="liq" d="M24 24 C19.6 17.6 17 15.4 13.4 15.4 A8.6 8.6 0 0 0 13.4 32.6 C17 32.6 19.6 30.4 24 24 C28.4 17.6 31 15.4 34.6 15.4 A8.6 8.6 0 0 1 34.6 32.6 C32 32.6 30.2 31.6 28 29"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M24 24 C19.6 17.6 17 15.4 13.4 15.4 A8.6 8.6 0 0 0 13.4 32.6 C17 32.6 19.6 30.4 24 24 C28.4 17.6 31 15.4 34.6 15.4 A8.6 8.6 0 0 1 34.6 32.6 C32 32.6 30.2 31.6 28 29"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M24 24 C19.6 17.6 17 15.4 13.4 15.4 A8.6 8.6 0 0 0 13.4 32.6 C17 32.6 19.6 30.4 24 24 C28.4 17.6 31 15.4 34.6 15.4 A8.6 8.6 0 0 1 34.6 32.6 C32 32.6 30.2 31.6 28 29" fill="none" stroke="#7A6BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {sign: null},
  motion: [{verb: "ring", part: "sign", pivot: [24, 24], amp: 14, cycles: 3, tone: "none", sfx: "endless"}],
};
