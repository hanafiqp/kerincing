// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chevron-last-simple",
  label: "Chevron last simple",
  group: "Basic arrows",
  story: "Jumps to the very end",
  color: "#2F9BFF",
  body: "ui",
  size: 0.8,
  simple: "chevron-last",
  line: `<g data-part="bar"><path class="liq" d="M37 8.5 V39.5"/></g><g data-part="chevron"><path class="liq" d="M11 39.4 L22.06 26.29 Q24 24 22.06 21.71 L11 8.6"/></g>`,
  glyph: `<g data-part="bar"><path class="i o" d="M37 8.5 V39.5"/></g><g data-part="chevron"><path class="i o" d="M11 39.4 L22.06 26.29 Q24 24 22.06 21.71 L11 8.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bar"><path d="M37 8.5 V39.5" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="chevron"><path d="M11 39.4 L22.06 26.29 Q24 24 22.06 21.71 L11 8.6" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {bar: null, chevron: null},
  motion: [{verb: "slide", part: "chevron", by: [3.4, 0], hold: 60, material: "switch", sfx: "arrive"}, {verb: "slide", part: "bar", by: [1.8, 0], hold: 40, sfx: "none", delay: 150}],
};
