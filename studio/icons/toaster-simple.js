// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "toaster-simple",
  label: "Toaster simple",
  group: "Food & drink",
  story: "Lever clicks down, toast pops up",
  color: "#FF9A2E",
  simple: "toaster",
  line: `<path class="s" d="M10.5 20 H31.5 A6 6 0 0 1 37.5 26 V36 A6 6 0 0 1 31.5 42 H10.5 A6 6 0 0 1 4.5 36 V26 A6 6 0 0 1 10.5 20 Z"/><g data-part="toast"><path d="M12 20 V11.5 A5 5 0 0 1 17 6.5 H25 A5 5 0 0 1 30 11.5 V20"/></g><g data-part="lever"><path d="M43.5 26 V32"/></g>`,
  glyph: `<path class="b" d="M10.5 20 H31.5 A6 6 0 0 1 37.5 26 V36 A6 6 0 0 1 31.5 42 H10.5 A6 6 0 0 1 4.5 36 V26 A6 6 0 0 1 10.5 20 Z"/><g data-part="toast"><path class="i" d="M12 20 V11.5 A5 5 0 0 1 17 6.5 H25 A5 5 0 0 1 30 11.5 V20"/></g><g data-part="lever"><path class="i" d="M43.5 26 V32"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 20 H31.5 A6 6 0 0 1 37.5 26 V36 A6 6 0 0 1 31.5 42 H10.5 A6 6 0 0 1 4.5 36 V26 A6 6 0 0 1 10.5 20 Z" fill="#FF9A2E" stroke="#FF9A2E"/><g data-part="toast"><path d="M12 20 V11.5 A5 5 0 0 1 17 6.5 H25 A5 5 0 0 1 30 11.5 V20" fill="none" stroke="#FF9A2E"/></g><g data-part="lever"><path d="M43.5 26 V32" fill="none" stroke="#FF9A2E"/></g></g></svg>`,
  parts: {toast: null, lever: null},
  motion: [{verb: "press", part: "lever", depth: 8}, {verb: "slide", part: "toast", by: [0, -9], hold: 420, material: "switch", delay: 160}],
};
