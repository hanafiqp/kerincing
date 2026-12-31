// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrows-exchange-diagonal-simple",
  label: "Arrows exchange diagonal simple",
  group: "Arrow ways",
  story: "Trade places over the corner",
  color: "#16C2B0",
  body: "ui",
  size: 0.8,
  simple: "arrows-exchange-diagonal",
  line: `<g data-part="a"><path class="liq" d="M6 30 L28.87 7.13 M28.87 21.25 L28.87 7.13 L14.75 7.13"/></g><g data-part="b"><path class="liq" d="M42 18 L19.13 40.87 M19.13 26.75 L19.13 40.87 L33.25 40.87"/></g>`,
  glyph: `<g data-part="a"><path class="i o" d="M6 30 L28.87 7.13"/><path class="i o" d="M28.87 21.25 L28.87 7.13 L14.75 7.13"/></g><g data-part="b"><path class="i o" d="M42 18 L19.13 40.87"/><path class="i o" d="M19.13 26.75 L19.13 40.87 L33.25 40.87"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="a"><path d="M6 30 L28.87 7.13" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M28.87 21.25 L28.87 7.13 L14.75 7.13" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g><g data-part="b"><path d="M42 18 L19.13 40.87" fill="none" stroke="#16C2B0" stroke-width="4.8"/><path d="M19.13 26.75 L19.13 40.87 L33.25 40.87" fill="none" stroke="#16C2B0" stroke-width="4.8"/></g></g></svg>`,
  parts: {a: null, b: null},
  motion: [{verb: "slide", part: "a", by: [2.6, -2.6], hold: 80, sfx: "swap"}, {verb: "slide", part: "b", by: [-2.6, 2.6], hold: 80, sfx: "none"}],
};
