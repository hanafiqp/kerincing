// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevrons-right-left-simple",
  label: "Chevrons right left simple",
  group: "Basic arrows",
  story: "Squeezes together",
  color: "#FF8A3D",
  body: "ui",
  size: 0.8,
  simple: "chevrons-right-left",
  line: `<g data-part="a"><path class="liq" d="M4.6 38.6 L15.42 26.26 Q17.4 24 15.42 21.74 L4.6 9.4"/></g><g data-part="b"><path class="liq" d="M43.4 9.4 L32.58 21.74 Q30.6 24 32.58 26.26 L43.4 38.6"/></g>`,
  glyph: `<g data-part="a"><path class="i o" d="M4.6 38.6 L15.42 26.26 Q17.4 24 15.42 21.74 L4.6 9.4"/></g><g data-part="b"><path class="i o" d="M43.4 9.4 L32.58 21.74 Q30.6 24 32.58 26.26 L43.4 38.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="a"><path d="M4.6 38.6 L15.42 26.26 Q17.4 24 15.42 21.74 L4.6 9.4" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g><g data-part="b"><path d="M43.4 9.4 L32.58 21.74 Q30.6 24 32.58 26.26 L43.4 38.6" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [2.6, 0], hold: 120, material: "leather", sfx: "shrink"}, {verb: "slide", part: "b", by: [-2.6, 0], hold: 120, sfx: "none"}],
};
