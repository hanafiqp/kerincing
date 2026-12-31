// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "flag-minus-simple",
  label: "Flag minus simple",
  group: "Basic places & time",
  story: "Flag waves, minus slides",
  color: "#FF5263",
  accent: "#FF8F4A",
  body: "cloth",
  size: 1.2,
  simple: "flag-minus",
  line: `<g data-part="cloth"><path class="s" d="M7.8 7.32 C12.2 4.68 16.6 4.68 21 7.32 C25.4 9.96 29.8 9.96 35.08 7.32 L35.08 24.04 C29.8 26.68 25.4 26.68 21 24.04 C16.6 21.4 12.2 21.4 7.8 24.04"/></g><path d="M7.8 4.68 V38.12"/><g data-part="mark"><path class="liq" d="M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="cloth"><path class="b" d="M7.8 7.32 C12.2 4.68 16.6 4.68 21 7.32 C25.4 9.96 29.8 9.96 35.08 7.32 L35.08 24.04 C29.8 26.68 25.4 26.68 21 24.04 C16.6 21.4 12.2 21.4 7.8 24.04"/></g><path class="i" d="M7.8 4.68 L7.8 7.67"/><path class="i" d="M7.8 24.15 L7.8 38.12"/><g data-part="mark"><path class="i" d="M29.5 36.5 H43.5"/></g><path class="ko i" d="M7.8 7.67 L7.8 24.15"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="cloth"><path d="M7.8 7.32 C12.2 4.68 16.6 4.68 21 7.32 C25.4 9.96 29.8 9.96 35.08 7.32 L35.08 24.04 C29.8 26.68 25.4 26.68 21 24.04 C16.6 21.4 12.2 21.4 7.8 24.04" fill="#FF5263" stroke="#FF5263"/></g><path d="M7.8 4.68 L7.8 7.67" fill="none" stroke="#FF5263"/><path d="M7.8 24.15 L7.8 38.12" fill="none" stroke="#FF5263"/><g data-part="mark"><path d="M29.5 36.5 H43.5" fill="none" stroke="#FF8F4A"/></g><path d="M7.8 7.67 L7.8 24.15" fill="none" stroke="#fff"/></g></svg>`,
  parts: {cloth: null, mark: null},
  motion: [{verb: "ring", part: "cloth", pivot: [7.8, 16.1], amp: 7, cycles: 2, tone: "none", sfx: "touch"}, {verb: "slide", part: "mark", by: [-4, 0], hold: 90, sfx: "remove", delay: 150}],
};
