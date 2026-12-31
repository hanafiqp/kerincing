// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevrons-to-axis-horizontal-simple",
  label: "Chevrons to axis horizontal simple",
  group: "Arrow ways",
  story: "Two chevrons close in on the line",
  color: "#F06595",
  body: "ui",
  size: 0.8,
  simple: "chevrons-to-axis-horizontal",
  line: `<g data-part="axis"><path class="liq" d="M24 4.3 L24 43.7"/></g><g data-part="a"><path class="liq" d="M5 14 L12.8 22.12 Q14.6 24 12.8 25.88 L5 34"/></g><g data-part="b"><path class="liq" d="M43 34 L35.2 25.88 Q33.4 24 35.2 22.12 L43 14"/></g>`,
  glyph: `<g data-part="axis"><path class="i o" d="M24 4.3 L24 43.7"/></g><g data-part="a"><path class="i o" d="M5 14 L12.8 22.12 Q14.6 24 12.8 25.88 L5 34"/></g><g data-part="b"><path class="i o" d="M43 34 L35.2 25.88 Q33.4 24 35.2 22.12 L43 14"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="axis"><path d="M24 4.3 L24 43.7" fill="none" stroke="#F06595" stroke-width="4.8"/></g><g data-part="a"><path d="M5 14 L12.8 22.12 Q14.6 24 12.8 25.88 L5 34" fill="none" stroke="#F06595" stroke-width="4.8"/></g><g data-part="b"><path d="M43 34 L35.2 25.88 Q33.4 24 35.2 22.12 L43 14" fill="none" stroke="#F06595" stroke-width="4.8"/></g></g></svg>`,
  parts: {axis: null, a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [2, 0], hold: 100, sfx: "shrink"}, {verb: "slide", part: "b", by: [-2, 0], hold: 100, sfx: "none"}],
};
