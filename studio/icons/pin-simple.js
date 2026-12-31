// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pin-simple",
  label: "Pin simple",
  group: "Cursors & actions",
  story: "Pin pulls back and pushes in",
  color: "#FF5F57",
  accent: "#C6D2E6",
  body: "plastic",
  size: 0.4,
  simple: "pin",
  line: `<g data-part="pin"><path class="s" d="M17 5.5 H31 V17 L38 25 V29.5 H10 V25 L17 17 Z"/><path d="M24 29.5 V43"/></g>`,
  glyph: `<g data-part="pin"><path class="b" d="M17 5.5 H31 V17 L38 25 V29.5 H10 V25 L17 17 Z"/><path class="i" d="M24 29.5 V43"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pin"><path d="M17 5.5 H31 V17 L38 25 V29.5 H10 V25 L17 17 Z" fill="#FF5F57" stroke="#FF5F57"/><path d="M24 29.5 V43" fill="none" stroke="#FF5F57"/></g></g></svg>`,
  parts: {pin: null},
  motion: [{verb: "slide", part: "pin", by: [0, -2.6], hold: 80, material: "drawer", sfx: "latch"}],
};
