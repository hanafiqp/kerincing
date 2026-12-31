// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevrons-down-up-simple",
  label: "Chevrons down up simple",
  group: "Basic arrows",
  story: "Folds shut",
  color: "#F06595",
  body: "ui",
  size: 0.8,
  simple: "chevrons-down-up",
  line: `<g data-part="a"><path class="liq" d="M9.4 4.6 L21.74 15.42 Q24 17.4 26.26 15.42 L38.6 4.6"/></g><g data-part="b"><path class="liq" d="M38.6 43.4 L26.26 32.58 Q24 30.6 21.74 32.58 L9.4 43.4"/></g>`,
  glyph: `<g data-part="a"><path class="i o" d="M9.4 4.6 L21.74 15.42 Q24 17.4 26.26 15.42 L38.6 4.6"/></g><g data-part="b"><path class="i o" d="M38.6 43.4 L26.26 32.58 Q24 30.6 21.74 32.58 L9.4 43.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="a"><path d="M9.4 4.6 L21.74 15.42 Q24 17.4 26.26 15.42 L38.6 4.6" fill="none" stroke="#F06595" stroke-width="4.8"/></g><g data-part="b"><path d="M38.6 43.4 L26.26 32.58 Q24 30.6 21.74 32.58 L9.4 43.4" fill="none" stroke="#F06595" stroke-width="4.8"/></g></g></svg>`,
  parts: {a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [0, 2.6], hold: 120, material: "stapler", sfx: "shrink"}, {verb: "slide", part: "b", by: [0, -2.6], hold: 120, sfx: "none"}],
};
