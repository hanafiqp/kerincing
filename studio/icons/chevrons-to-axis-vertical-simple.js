// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevrons-to-axis-vertical-simple",
  label: "Chevrons to axis vertical simple",
  group: "Arrow ways",
  story: "Two chevrons close in on the line",
  color: "#F06595",
  body: "ui",
  size: 0.8,
  simple: "chevrons-to-axis-vertical",
  line: `<g data-part="axis"><path class="liq" d="M43.7 24 L4.3 24"/></g><g data-part="a"><path class="liq" d="M34 5 L25.88 12.8 Q24 14.6 22.12 12.8 L14 5"/></g><g data-part="b"><path class="liq" d="M14 43 L22.12 35.2 Q24 33.4 25.88 35.2 L34 43"/></g>`,
  glyph: `<g data-part="axis"><path class="i o" d="M43.7 24 L4.3 24"/></g><g data-part="a"><path class="i o" d="M34 5 L25.88 12.8 Q24 14.6 22.12 12.8 L14 5"/></g><g data-part="b"><path class="i o" d="M14 43 L22.12 35.2 Q24 33.4 25.88 35.2 L34 43"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="axis"><path d="M43.7 24 L4.3 24" fill="none" stroke="#F06595" stroke-width="4.8"/></g><g data-part="a"><path d="M34 5 L25.88 12.8 Q24 14.6 22.12 12.8 L14 5" fill="none" stroke="#F06595" stroke-width="4.8"/></g><g data-part="b"><path d="M14 43 L22.12 35.2 Q24 33.4 25.88 35.2 L34 43" fill="none" stroke="#F06595" stroke-width="4.8"/></g></g></svg>`,
  parts: {axis: null, a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [0, 2], hold: 100, sfx: "shrink"}, {verb: "slide", part: "b", by: [0, -2], hold: 100, sfx: "none"}],
};
