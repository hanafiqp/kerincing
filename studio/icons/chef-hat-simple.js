// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chef-hat-simple",
  label: "Chef hat simple",
  group: "Restaurant & bar",
  story: "Toque hops, puff swells up",
  color: "#FF7A45",
  simple: "chef-hat",
  line: `<g data-part="hat"><g data-part="puff"><path class="s" d="M13 26 A8 8 0 1 1 15.3 11 A9.2 9.2 0 0 1 32.7 11 A8 8 0 1 1 35 26"/></g><path class="s" d="M13 26 V42.5 H35 V26"/><path d="M13 34.5 H35"/></g>`,
  glyph: `<g data-part="hat"><g data-part="puff"><path class="b" d="M13 26 A8 8 0 1 1 15.3 11 A9.2 9.2 0 0 1 32.7 11 A8 8 0 1 1 35 26"/></g><path class="b" d="M13 26 V42.5 H35 V26"/><path class="ko i" d="M13 34.5 H35"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="hat"><g data-part="puff"><path d="M13 26 A8 8 0 1 1 15.3 11 A9.2 9.2 0 0 1 32.7 11 A8 8 0 1 1 35 26" fill="#FF7A45" stroke="#FF7A45"/></g><path d="M13 26 V42.5 H35 V26" fill="#FF7A45" stroke="#FF7A45"/><path d="M13 34.5 H35" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {hat: null, puff: "hat"},
  motion: [{verb: "slide", part: "hat", by: [0, -4], material: "none", hold: 140}, {verb: "pop", sfx: "boing", part: "puff", scale: 1.14, origin: "50% 100%", delay: 60}],
};
