// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "move-drag-simple",
  label: "Move simple",
  group: "Arrows & navigation",
  story: "Four arrows push out from the grip",
  color: "#8B5CF6",
  simple: "move-drag",
  line: `<g data-part="up"><path class="liq" d="M24 26.6 V5.5 M18 11.5 L24 5.5 L30 11.5"/></g><g data-part="right"><path class="liq" d="M21.4 24 H42.5 M36.5 18 L42.5 24 L36.5 30"/></g><g data-part="down"><path class="liq" d="M24 21.4 V42.5 M18 36.5 L24 42.5 L30 36.5"/></g><g data-part="left"><path class="liq" d="M26.6 24 H5.5 M11.5 18 L5.5 24 L11.5 30"/></g>`,
  glyph: `<g data-part="up"><path class="i o" d="M24 26.6 V5.5"/><path class="i o" d="M18 11.5 L24 5.5 L30 11.5"/></g><g data-part="right"><path class="i o" d="M21.4 24 H42.5"/><path class="i o" d="M36.5 18 L42.5 24 L36.5 30"/></g><g data-part="down"><path class="i o" d="M24 21.4 V42.5"/><path class="i o" d="M18 36.5 L24 42.5 L30 36.5"/></g><g data-part="left"><path class="i o" d="M26.6 24 H5.5"/><path class="i o" d="M11.5 18 L5.5 24 L11.5 30"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="up"><path d="M24 26.6 V5.5" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M18 11.5 L24 5.5 L30 11.5" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g><g data-part="right"><path d="M21.4 24 H42.5" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M36.5 18 L42.5 24 L36.5 30" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g><g data-part="down"><path d="M24 21.4 V42.5" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M18 36.5 L24 42.5 L30 36.5" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g><g data-part="left"><path d="M26.6 24 H5.5" fill="none" stroke="#8B5CF6" stroke-width="4.8"/><path d="M11.5 18 L5.5 24 L11.5 30" fill="none" stroke="#8B5CF6" stroke-width="4.8"/></g></g></svg>`,
  parts: {up: null, right: null, down: null, left: null},
  motion: [{verb: "slide", part: "up", by: [0, -2.6], hold: 260, material: "none", sfx: "nudge"}, {verb: "slide", part: "right", by: [2.6, 0], hold: 260, material: "none"}, {verb: "slide", part: "down", by: [0, 2.6], hold: 260, material: "none"}, {verb: "slide", part: "left", by: [-2.6, 0], hold: 260, material: "none"}],
};
