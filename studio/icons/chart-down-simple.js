// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chart-down-simple",
  label: "Chart going down simple",
  group: "Charts",
  story: "Bars shrink, the arrow slides down",
  color: "#F4525E",
  body: "ui",
  size: 1.6,
  simple: "chart-down",
  line: `<g data-part="bar1"><path class="liq" d="M10 42 V19"/></g><g data-part="bar2"><path class="liq" d="M24 42 V26.5"/></g><g data-part="bar3"><path class="liq" d="M38 42 V33"/></g><g data-part="arrow"><path class="liq" d="M8 6 L38.5 17.5 M29.1 20.8 L38.5 17.5 L33.6 8.8"/></g>`,
  glyph: `<g data-part="bar1"><path class="i o" d="M10 42 V19"/></g><g data-part="bar2"><path class="i o" d="M24 42 V26.5"/></g><g data-part="bar3"><path class="i o" d="M38 42 V33"/></g><g data-part="arrow"><path class="i o" d="M8 6 L38.5 17.5"/><path class="i o" d="M29.1 20.8 L38.5 17.5 L33.6 8.8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bar1"><path d="M10 42 V19" fill="none" stroke="#F4525E" stroke-width="4.8"/></g><g data-part="bar2"><path d="M24 42 V26.5" fill="none" stroke="#F4525E" stroke-width="4.8"/></g><g data-part="bar3"><path d="M38 42 V33" fill="none" stroke="#F4525E" stroke-width="4.8"/></g><g data-part="arrow"><path d="M8 6 L38.5 17.5" fill="none" stroke="#F4525E" stroke-width="4.8"/><path d="M29.1 20.8 L38.5 17.5 L33.6 8.8" fill="none" stroke="#F4525E" stroke-width="4.8"/></g></g></svg>`,
  parts: {bar1: null, bar2: null, bar3: null, arrow: null},
  motion: [{verb: "open", part: "bar1", hinge: [10, 44], mode: "fold", fold: 0.45, hold: 40, delay: 0, sfx: "none"}, {verb: "open", part: "bar2", hinge: [24, 44], mode: "fold", fold: 0.45, hold: 40, delay: 90, sfx: "none"}, {verb: "open", part: "bar3", hinge: [38, 44], mode: "fold", fold: 0.45, hold: 40, delay: 180, sfx: "none"}, {verb: "slide", part: "arrow", by: [-4, -2], hold: 60, material: "none", delay: 180, sfx: "fall"}],
};
