// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "more-dots-simple",
  label: "More simple",
  group: "Arrows & navigation",
  story: "Dots pop one by one",
  color: "#A970FF",
  simple: "more-dots",
  line: `<g data-part="dot1"><circle class="pt" cx="8.5" cy="24" r="3.8"/></g><g data-part="dot2"><circle class="pt" cx="24" cy="24" r="3.8"/></g><g data-part="dot3"><circle class="pt" cx="39.5" cy="24" r="3.8"/></g>`,
  glyph: `<g data-part="dot1"><circle class="pt" cx="8.5" cy="24" r="3.8"/></g><g data-part="dot2"><circle class="pt" cx="24" cy="24" r="3.8"/></g><g data-part="dot3"><circle class="pt" cx="39.5" cy="24" r="3.8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="dot1"><circle cx="8.5" cy="24" r="3.8" fill="#A970FF"/></g><g data-part="dot2"><circle cx="24" cy="24" r="3.8" fill="#A970FF"/></g><g data-part="dot3"><circle cx="39.5" cy="24" r="3.8" fill="#A970FF"/></g></g></svg>`,
  parts: {dot1: null, dot2: null, dot3: null},
  motion: [{verb: "pop", part: "dot1", scale: 1.3, tone: "none", sfx: "dots", delay: 0}, {verb: "pop", part: "dot2", scale: 1.3, tone: "none", sfx: "none", delay: 120}, {verb: "pop", part: "dot3", scale: 1.3, tone: "none", sfx: "none", delay: 240}],
};
