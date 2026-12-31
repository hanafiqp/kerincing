// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cloud-check-simple",
  label: "Cloud check simple",
  group: "Cloud & servers",
  story: "Cloud drifts, check lands",
  color: "#4DA6F2",
  body: "cloth",
  size: 1.6,
  simple: "cloud-check",
  line: `<g data-part="cloud"><path class="s" d="M14.5 38 A9.5 9.5 0 0 1 13.3 19.1 A12 12 0 0 1 36.3 17.8 A10.3 10.3 0 0 1 33.7 38 Z"/><g data-part="mark"><path d="M17 25.3 L22 30.3 L31 20.5"/></g></g>`,
  glyph: `<g data-part="cloud"><path class="b" d="M14.5 38 A9.5 9.5 0 0 1 13.3 19.1 A12 12 0 0 1 36.3 17.8 A10.3 10.3 0 0 1 33.7 38 Z"/><g data-part="mark"><path class="ko i" d="M17 25.3 L22 30.3 L31 20.5"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cloud"><path d="M14.5 38 A9.5 9.5 0 0 1 13.3 19.1 A12 12 0 0 1 36.3 17.8 A10.3 10.3 0 0 1 33.7 38 Z" fill="#4DA6F2" stroke="#4DA6F2"/><g data-part="mark"><path d="M17 25.3 L22 30.3 L31 20.5" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {cloud: null, mark: "cloud"},
  motion: [{verb: "slide", part: "cloud", by: [2.4, 0], hold: 40, material: "whoosh"}, {verb: "pop", part: "mark", scale: 1.25, sfx: "success", delay: 150}],
};
