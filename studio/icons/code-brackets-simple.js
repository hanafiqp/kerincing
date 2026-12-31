// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "code-brackets-simple",
  label: "Code brackets simple",
  group: "Code & git",
  story: "Brackets squeeze in, spring apart",
  color: "#3B82F6",
  body: "ui",
  size: 1,
  simple: "code-brackets",
  line: `<g data-part="lt"><path class="liq" d="M14.5 12.5 L4.5 24 L14.5 35.5"/></g><path class="liq" d="M27 7.5 L21 40.5"/><g data-part="gt"><path class="liq" d="M33.5 12.5 L43.5 24 L33.5 35.5"/></g>`,
  glyph: `<g data-part="lt"><path class="i o" d="M14.5 12.5 L4.5 24 L14.5 35.5"/></g><path class="i o" d="M27 7.5 L21 40.5"/><g data-part="gt"><path class="i o" d="M33.5 12.5 L43.5 24 L33.5 35.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="lt"><path d="M14.5 12.5 L4.5 24 L14.5 35.5" fill="none" stroke="#3B82F6" stroke-width="4.8"/></g><path d="M27 7.5 L21 40.5" fill="none" stroke="#3B82F6" stroke-width="4.8"/><g data-part="gt"><path d="M33.5 12.5 L43.5 24 L33.5 35.5" fill="none" stroke="#3B82F6" stroke-width="4.8"/></g></g></svg>`,
  parts: {lt: null, gt: null},
  motion: [{verb: "slide", part: "lt", by: [2, 0], hold: 60, material: "switch", sfx: "pair"}, {verb: "slide", part: "gt", by: [-2, 0], hold: 60, material: "none"}],
};
