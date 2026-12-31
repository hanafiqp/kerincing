// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "ocean-wave-simple",
  label: "Ocean wave simple",
  group: "Weather & nature",
  story: "Slides out and back",
  color: "#16A6D9",
  simple: "ocean-wave",
  line: `<g data-part="crest"><path class="liq" d="M5 11c4.7 0 4.7 4 9.5 4s4.7-4 9.5-4 4.7 4 9.5 4 4.7-4 9.5-4"/></g><g data-part="mid"><path class="liq" d="M5 22c4.7 0 4.7 4 9.5 4s4.7-4 9.5-4 4.7 4 9.5 4 4.7-4 9.5-4"/></g><g data-part="low"><path class="liq" d="M5 33c4.7 0 4.7 4 9.5 4s4.7-4 9.5-4 4.7 4 9.5 4 4.7-4 9.5-4"/></g>`,
  glyph: `<g data-part="crest"><path class="i o" d="M5 11c4.7 0 4.7 4 9.5 4s4.7-4 9.5-4 4.7 4 9.5 4 4.7-4 9.5-4"/></g><g data-part="mid"><path class="i o" d="M5 22c4.7 0 4.7 4 9.5 4s4.7-4 9.5-4 4.7 4 9.5 4 4.7-4 9.5-4"/></g><g data-part="low"><path class="i o" d="M5 33c4.7 0 4.7 4 9.5 4s4.7-4 9.5-4 4.7 4 9.5 4 4.7-4 9.5-4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="crest"><path d="M5 11c4.7 0 4.7 4 9.5 4s4.7-4 9.5-4 4.7 4 9.5 4 4.7-4 9.5-4" fill="none" stroke="#16A6D9" stroke-width="4.8"/></g><g data-part="mid"><path d="M5 22c4.7 0 4.7 4 9.5 4s4.7-4 9.5-4 4.7 4 9.5 4 4.7-4 9.5-4" fill="none" stroke="#16A6D9" stroke-width="4.8"/></g><g data-part="low"><path d="M5 33c4.7 0 4.7 4 9.5 4s4.7-4 9.5-4 4.7 4 9.5 4 4.7-4 9.5-4" fill="none" stroke="#16A6D9" stroke-width="4.8"/></g></g></svg>`,
  parts: {crest: null, mid: null, low: null},
  motion: [{verb: "slide", part: "crest", by: [0, -3], hold: 40, delay: 0, sfx: "water"}, {verb: "slide", part: "mid", by: [0, -3], hold: 40, delay: 130, sfx: "none"}, {verb: "slide", part: "low", by: [0, -3], hold: 40, delay: 260, sfx: "none"}],
};
