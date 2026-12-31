// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "skip-forward-simple",
  label: "Skip forward simple",
  group: "Media controls",
  story: "Triangle dashes into the end bar",
  color: "#2F9BFF",
  simple: "skip-forward",
  line: `<g data-part="tri"><path class="s" d="M8 10.4 V37.6 A2.5 2.5 0 0 0 11.9 39.7 L31.3 26.1 A2.5 2.5 0 0 0 31.3 21.9 L11.9 8.3 A2.5 2.5 0 0 0 8 10.4 Z"/></g><g data-part="bar"><path d="M40 8 V40"/></g>`,
  glyph: `<g data-part="tri"><path class="b" d="M8 10.4 V37.6 A2.5 2.5 0 0 0 11.9 39.7 L31.3 26.1 A2.5 2.5 0 0 0 31.3 21.9 L11.9 8.3 A2.5 2.5 0 0 0 8 10.4 Z"/></g><g data-part="bar"><path class="i" d="M40 8 V40"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="tri"><path d="M8 10.4 V37.6 A2.5 2.5 0 0 0 11.9 39.7 L31.3 26.1 A2.5 2.5 0 0 0 31.3 21.9 L11.9 8.3 A2.5 2.5 0 0 0 8 10.4 Z" fill="#2F9BFF" stroke="#2F9BFF"/></g><g data-part="bar"><path d="M40 8 V40" fill="none" stroke="#2F9BFF"/></g></g></svg>`,
  parts: {tri: null, bar: null},
  motion: [{verb: "slide", part: "tri", by: [3, 0], hold: 140, sfx: "swoosh"}, {verb: "slide", part: "bar", by: [2, 0], hold: 60, delay: 230, material: "switch"}],
};
