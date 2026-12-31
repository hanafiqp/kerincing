// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "wind-simple",
  label: "Wind simple",
  group: "Weather & nature",
  story: "Gusts sweep across, one after another",
  color: "#1FC2A0",
  simple: "wind",
  line: `<g data-part="gustA"><path class="liq" d="M5 15.5 H18.5 A5.2 5.2 0 1 0 13.3 10.3"/></g><g data-part="gustB"><path class="liq" d="M5 24.5 H36.5 A6.8 6.8 0 1 0 30.3 14.8"/></g><g data-part="gustC"><path class="liq" d="M10 33.5 H25 A5 5 0 1 1 20 38.5"/></g>`,
  glyph: `<g data-part="gustA"><path class="i o" d="M5 15.5 H18.5 A5.2 5.2 0 1 0 13.3 10.3"/></g><g data-part="gustB"><path class="i o" d="M5 24.5 H36.5 A6.8 6.8 0 1 0 30.3 14.8"/></g><g data-part="gustC"><path class="i o" d="M10 33.5 H25 A5 5 0 1 1 20 38.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="gustA"><path d="M5 15.5 H18.5 A5.2 5.2 0 1 0 13.3 10.3" fill="none" stroke="#1FC2A0" stroke-width="4.8"/></g><g data-part="gustB"><path d="M5 24.5 H36.5 A6.8 6.8 0 1 0 30.3 14.8" fill="none" stroke="#1FC2A0" stroke-width="4.8"/></g><g data-part="gustC"><path d="M10 33.5 H25 A5 5 0 1 1 20 38.5" fill="none" stroke="#1FC2A0" stroke-width="4.8"/></g></g></svg>`,
  parts: {gustA: null, gustB: null, gustC: null},
  motion: [{verb: "slide", part: "gustA", by: [2.5, 0], hold: 160, material: "whoosh", sfx: "wind", delay: 0}, {verb: "slide", part: "gustB", by: [2.5, 0], hold: 160, material: "none", delay: 110}, {verb: "slide", part: "gustC", by: [2.5, 0], hold: 160, material: "none", delay: 220}],
};
