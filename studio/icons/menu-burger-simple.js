// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "menu-burger-simple",
  label: "Menu simple",
  group: "Arrows & navigation",
  story: "Bars slide out one after another",
  color: "#FF8A3D",
  simple: "menu-burger",
  line: `<g data-part="top"><path class="liq" d="M40.7 11.8 L7.3 11.8"/></g><g data-part="mid"><path class="liq" d="M40.7 24 L7.3 24"/></g><g data-part="bottom"><path class="liq" d="M40.7 36.2 L7.3 36.2"/></g>`,
  glyph: `<g data-part="top"><path class="i o" d="M40.7 11.8 L7.3 11.8"/></g><g data-part="mid"><path class="i o" d="M40.7 24 L7.3 24"/></g><g data-part="bottom"><path class="i o" d="M40.7 36.2 L7.3 36.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="top"><path d="M40.7 11.8 L7.3 11.8" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g><g data-part="mid"><path d="M40.7 24 L7.3 24" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g><g data-part="bottom"><path d="M40.7 36.2 L7.3 36.2" fill="none" stroke="#FF8A3D" stroke-width="4.8"/></g></g></svg>`,
  parts: {top: null, mid: null, bottom: null},
  motion: [{verb: "slide", part: "top", by: [3, 0], hold: 220, material: "none", delay: 0, sfx: "rows"}, {verb: "slide", part: "mid", by: [3, 0], hold: 220, material: "none", delay: 80}, {verb: "slide", part: "bottom", by: [3, 0], hold: 220, material: "none", delay: 160}],
};
