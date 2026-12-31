// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "exclamation-mark-simple",
  label: "Exclamation mark simple",
  group: "Basics",
  story: "Jumps up in alarm",
  color: "#FF8A3D",
  body: "ui",
  size: 0.8,
  simple: "exclamation-mark",
  line: `<g data-part="sign"><path class="liq" d="M24 7 V29"/></g><g data-part="dot"><circle class="pt" cx="24" cy="39" r="2.8"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M24 7 V29"/></g><g data-part="dot"><circle class="pt" cx="24" cy="39" r="2.8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M24 7 V29" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g><g data-part="dot"><circle cx="24" cy="39" r="2.8" fill="#FF8A3D"/></g></g></svg>`,
  parts: {sign: null, dot: null},
  motion: [{verb: "slide", part: "sign", by: [0, -3], hold: 50, sfx: "alert"}, {verb: "pop", part: "dot", scale: 1.25, delay: 120, sfx: "none"}],
};
