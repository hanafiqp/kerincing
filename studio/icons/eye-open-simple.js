// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "eye-open-simple",
  label: "Show (eye open) simple",
  group: "Security",
  story: "Eye blinks, then glances aside",
  color: "#0EA5E9",
  simple: "eye-open",
  line: `<g data-part="eye"><path class="s" d="M4 24c4.8-8.3 11.5-12.5 20-12.5S39.2 15.7 44 24c-4.8 8.3-11.5 12.5-20 12.5S8.8 32.3 4 24Z"/><g data-part="iris"><path class="s lt" d="M29.5 24 A5.5 5.5 0 0 1 24 29.5 A5.5 5.5 0 0 1 18.5 24 A5.5 5.5 0 0 1 24 18.5 A5.5 5.5 0 0 1 29.5 24 Z"/></g></g>`,
  glyph: `<g data-part="eye"><path class="b" d="M4 24c4.8-8.3 11.5-12.5 20-12.5S39.2 15.7 44 24c-4.8 8.3-11.5 12.5-20 12.5S8.8 32.3 4 24Z"/><g data-part="iris"><path class="ko i" d="M29.5 24 A5.5 5.5 0 0 1 24 29.5 A5.5 5.5 0 0 1 18.5 24 A5.5 5.5 0 0 1 24 18.5 A5.5 5.5 0 0 1 29.5 24 Z"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="eye"><path d="M4 24c4.8-8.3 11.5-12.5 20-12.5S39.2 15.7 44 24c-4.8 8.3-11.5 12.5-20 12.5S8.8 32.3 4 24Z" fill="#0EA5E9" stroke="#0EA5E9"/><g data-part="iris"><path d="M29.5 24 A5.5 5.5 0 0 1 24 29.5 A5.5 5.5 0 0 1 18.5 24 A5.5 5.5 0 0 1 24 18.5 A5.5 5.5 0 0 1 29.5 24 Z" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {eye: null, iris: "eye"},
  motion: [{verb: "open", part: "eye", hinge: [24, 24], mode: "fold", fold: 0.45, hold: 40, material: "soft", sfx: "none"}, {verb: "slide", part: "iris", by: [4, 0], hold: 320, material: "switch", delay: 460}],
};
