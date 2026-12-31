// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevrons-left-right-simple",
  label: "Chevrons left right simple",
  group: "Basic arrows",
  story: "Stretches apart",
  color: "#2F9BFF",
  body: "ui",
  size: 0.8,
  simple: "chevrons-left-right",
  line: `<g data-part="a"><path class="liq" d="M18.6 38.6 L7.78 26.26 Q5.8 24 7.78 21.74 L18.6 9.4"/></g><g data-part="b"><path class="liq" d="M29.4 9.4 L40.22 21.74 Q42.2 24 40.22 26.26 L29.4 38.6"/></g>`,
  glyph: `<g data-part="a"><path class="i o" d="M18.6 38.6 L7.78 26.26 Q5.8 24 7.78 21.74 L18.6 9.4"/></g><g data-part="b"><path class="i o" d="M29.4 9.4 L40.22 21.74 Q42.2 24 40.22 26.26 L29.4 38.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="a"><path d="M18.6 38.6 L7.78 26.26 Q5.8 24 7.78 21.74 L18.6 9.4" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="b"><path d="M29.4 9.4 L40.22 21.74 Q42.2 24 40.22 26.26 L29.4 38.6" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [-2.6, 0], hold: 120, material: "zip", sfx: "grow"}, {verb: "slide", part: "b", by: [2.6, 0], hold: 120, sfx: "none"}],
};
