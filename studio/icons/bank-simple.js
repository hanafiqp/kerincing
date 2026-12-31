// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "bank-simple",
  label: "Bank simple",
  group: "Payments",
  story: "Slides out and back",
  color: "#16A394",
  simple: "bank",
  line: `<g data-part="roof"><path class="s" d="M5.5 17.5 L24 6 L42.5 17.5 Z"/></g><path d="M10.5 24 V34 M19.5 24 V34 M28.5 24 V34 M37.5 24 V34 M6 41.5 H42"/>`,
  glyph: `<g data-part="roof"><path class="b" d="M5.5 17.5 L24 6 L42.5 17.5 Z"/></g><path class="i" d="M10.5 24 V34"/><path class="i" d="M19.5 24 V34"/><path class="i" d="M28.5 24 V34"/><path class="i" d="M37.5 24 V34"/><path class="i" d="M6 41.5 H42"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="roof"><path d="M5.5 17.5 L24 6 L42.5 17.5 Z" fill="#16A394" stroke="#16A394"/></g><path d="M10.5 24 V34" fill="none" stroke="#16A394"/><path d="M19.5 24 V34" fill="none" stroke="#16A394"/><path d="M28.5 24 V34" fill="none" stroke="#16A394"/><path d="M37.5 24 V34" fill="none" stroke="#16A394"/><path d="M6 41.5 H42" fill="none" stroke="#16A394"/></g></svg>`,
  parts: {roof: null},
  motion: [{verb: "slide", part: "roof", by: [0, -2], hold: 160, material: "hard", sfx: "coin"}],
};
