// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "equalizer-simple",
  label: "Equalizer simple",
  group: "Media controls",
  story: "Level bars bounce to the music",
  color: "#10B981",
  simple: "equalizer",
  line: `<g data-part="bar1"><path class="liq" d="M7.88 20.3 L7.88 40.7"/></g><g data-part="bar2"><path class="liq" d="M18.63 8.3 L18.63 40.7"/></g><g data-part="bar3"><path class="liq" d="M29.38 25.3 L29.38 40.7"/></g><g data-part="bar4"><path class="liq" d="M40.13 14.3 L40.13 40.7"/></g>`,
  glyph: `<g data-part="bar1"><path class="i o" d="M7.88 20.3 L7.88 40.7"/></g><g data-part="bar2"><path class="i o" d="M18.63 8.3 L18.63 40.7"/></g><g data-part="bar3"><path class="i o" d="M29.38 25.3 L29.38 40.7"/></g><g data-part="bar4"><path class="i o" d="M40.13 14.3 L40.13 40.7"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bar1"><path d="M7.88 20.3 L7.88 40.7" fill="none" stroke="#10B981" stroke-width="4.8"/></g><g data-part="bar2"><path d="M18.63 8.3 L18.63 40.7" fill="none" stroke="#10B981" stroke-width="4.8"/></g><g data-part="bar3"><path d="M29.38 25.3 L29.38 40.7" fill="none" stroke="#10B981" stroke-width="4.8"/></g><g data-part="bar4"><path d="M40.13 14.3 L40.13 40.7" fill="none" stroke="#10B981" stroke-width="4.8"/></g></g></svg>`,
  parts: {bar1: null, bar2: null, bar3: null, bar4: null},
  motion: [{verb: "open", part: "bar1", hinge: [7.875, 42], mode: "fold", fold: 1.45, hold: 140, sfx: "music"}, {verb: "open", part: "bar2", hinge: [18.625, 42], mode: "fold", fold: 0.55, hold: 140, delay: 90, sfx: "none"}, {verb: "open", part: "bar3", hinge: [29.375, 42], mode: "fold", fold: 1.7, hold: 140, delay: 170, sfx: "none"}, {verb: "open", part: "bar4", hinge: [40.125, 42], mode: "fold", fold: 0.6, hold: 140, delay: 60, sfx: "none"}],
};
