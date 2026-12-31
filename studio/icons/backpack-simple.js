// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "backpack-simple",
  label: "Backpack simple",
  group: "Travel",
  story: "Zip slides, pocket opens, zips shut",
  color: "#E0483E",
  simple: "backpack",
  line: `<path class="s" d="M11 23.5a13 13 0 0 1 26 0V38a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4Z"/><path d="M18 11.5V8.5A4 4 0 0 1 22 4.5h4A4 4 0 0 1 30 8.5v3"/><g data-part="pull"><path d="M19 21.5h10"/></g><g data-part="pocket"><path d="M18 42v-8a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v8"/></g>`,
  glyph: `<path class="b" d="M11 23.5a13 13 0 0 1 26 0V38a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4Z"/><path class="i" d="M18 11.5V8.5A4 4 0 0 1 22 4.5h4A4 4 0 0 1 30 8.5v3"/><g data-part="pull"><path class="ko i" d="M19 21.5h10"/></g><g data-part="pocket"><path class="ko i" d="M18 42v-8a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M11 23.5a13 13 0 0 1 26 0V38a4 4 0 0 1-4 4H15a4 4 0 0 1-4-4Z" fill="#E0483E" stroke="#E0483E"/><path d="M18 11.5V8.5A4 4 0 0 1 22 4.5h4A4 4 0 0 1 30 8.5v3" fill="none" stroke="#E0483E"/><g data-part="pull"><path d="M19 21.5h10" fill="none" stroke="#fff"/></g><g data-part="pocket"><path d="M18 42v-8a3 3 0 0 1 3-3h6a3 3 0 0 1 3 3v8" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {pull: null, pocket: null},
  motion: [{verb: "slide", part: "pull", by: [2.5, 0], hold: 420, material: "zip"}, {verb: "open", part: "pocket", hinge: [24, 42], mode: "fold", fold: 0.6, hold: 260, material: "soft", delay: 260}],
};
