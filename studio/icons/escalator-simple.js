// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "escalator-simple",
  label: "Escalator simple",
  group: "Buildings",
  story: "Carries you up",
  color: "#4A90FF",
  body: "metal",
  size: 4,
  simple: "escalator",
  line: `<g data-part="body"><path class="liq" d="M4.5 42 H13.5 V33.5 H22 V25 H30.5 V16.5 H43.5"/></g><g data-part="top"><path class="liq" d="M4.5 28 L24 8.5 H38"/></g>`,
  glyph: `<g data-part="body"><path class="i o" d="M4.5 42 H13.5 V33.5 H22 V25 H30.5 V16.5 H43.5"/></g><g data-part="top"><path class="i o" d="M4.5 28 L24 8.5 H38"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="body"><path d="M4.5 42 H13.5 V33.5 H22 V25 H30.5 V16.5 H43.5" fill="none" stroke="#4A90FF" stroke-width="4.8"/></g><g data-part="top"><path d="M4.5 28 L24 8.5 H38" fill="none" stroke="#4A90FF" stroke-width="4.8"/></g></g></svg>`,
  parts: {body: null, top: null},
  motion: [{verb: "slide", part: "top", by: [2.4, -2.4], hold: 50, sfx: "motor"}],
};
