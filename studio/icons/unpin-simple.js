// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "unpin-simple",
  label: "Unpin simple",
  group: "Cursors & actions",
  story: "Pin pops out from behind the slash",
  color: "#FF5F57",
  accent: "#C6D2E6",
  body: "plastic",
  size: 0.5,
  simple: "unpin",
  line: `<g data-part="pin"><path class="s" d="M20 5.5 H31 V17 L38 25 V29"/><path class="s" d="M14 20.5 L10 25 V29.5 H20.5"/><path d="M24 34 V43"/></g><g data-part="slash"><path d="M6 6 L42 42"/></g>`,
  glyph: `<g data-part="pin"><path class="b" d="M20 5.5 H31 V17 L38 25 V29"/><path class="b" d="M14 20.5 L10 25 V29.5 H20.5"/><path class="i" d="M24 34 V43"/></g><g data-part="slash"><path class="i" d="M6 6 L42 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pin"><path d="M20 5.5 H31 V17 L38 25 V29" fill="#FF5F57" stroke="#FF5F57"/><path d="M14 20.5 L10 25 V29.5 H20.5" fill="#FF5F57" stroke="#FF5F57"/><path d="M24 34 V43" fill="none" stroke="#FF5F57"/></g><g data-part="slash"><path d="M6 6 L42 42" fill="none" stroke="#FF5F57"/></g></g></svg>`,
  parts: {pin: null, slash: null},
  motion: [{verb: "slide", part: "pin", by: [0, -2], hold: 300, material: "none", sfx: "pop"}, {verb: "pop", part: "slash", scale: 1.06, tone: "none", sfx: "none", delay: 60}],
};
