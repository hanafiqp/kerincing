// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "fax-machine-simple",
  label: "Fax machine simple",
  group: "Communication",
  story: "Start beeps, page feeds into the slot",
  color: "#A78BFA",
  accent: "#FFC940",
  simple: "fax-machine",
  line: `<path class="s" d="M9.5 20 H38.5 A5 5 0 0 1 43.5 25 V37 A5 5 0 0 1 38.5 42 H9.5 A5 5 0 0 1 4.5 37 V25 A5 5 0 0 1 9.5 20 Z"/><path d="M13 31 H24"/><g data-part="key"><circle class="pt" cx="35" cy="31" r="2.8"/></g><g data-part="page"><path d="M13 20 V5 H35 V20 M20.5 12.5 H27.5"/></g>`,
  glyph: `<path class="b" d="M9.5 20 H38.5 A5 5 0 0 1 43.5 25 V37 A5 5 0 0 1 38.5 42 H9.5 A5 5 0 0 1 4.5 37 V25 A5 5 0 0 1 9.5 20 Z"/><g data-part="key"><circle class="ko pt" cx="35" cy="31" r="2.8"/></g><g data-part="page"><path class="i" d="M13 20 V5 H35 V20"/><path class="i" d="M20.5 12.5 H27.5"/></g><path class="ko i" d="M13 31 H24"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9.5 20 H38.5 A5 5 0 0 1 43.5 25 V37 A5 5 0 0 1 38.5 42 H9.5 A5 5 0 0 1 4.5 37 V25 A5 5 0 0 1 9.5 20 Z" fill="#A78BFA" stroke="#A78BFA"/><g data-part="key"><circle cx="35" cy="31" r="2.8" fill="#fff"/></g><g data-part="page"><path d="M13 20 V5 H35 V20" fill="none" stroke="#A78BFA"/><path d="M20.5 12.5 H27.5" fill="none" stroke="#A78BFA"/></g><path d="M13 31 H24" fill="none" stroke="#fff"/></g></svg>`,
  parts: {key: null, page: null},
  motion: [{verb: "press", sfx: "beep", part: "key", depth: 1.4}, {verb: "slide", sfx: "rustle", part: "page", by: [0, 9], hold: 420, delay: 220}],
};
