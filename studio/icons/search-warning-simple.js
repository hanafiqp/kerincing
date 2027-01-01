// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "search-warning-simple",
  label: "Search warning simple",
  group: "Find & link",
  story: "Lens looks round, warning wobbles",
  color: "#2F9BFF",
  body: "glass",
  size: 0.8,
  simple: "search-warning",
  line: `<g data-part="base"><path class="liq" d="M31.12 18.76 A12.76 12.76 0 0 1 18.36 31.52 A12.76 12.76 0 0 1 5.6 18.76 A12.76 12.76 0 0 1 18.36 6 A12.76 12.76 0 0 1 31.12 18.76 Z"/><path class="liq" d="M27.6 28 L30.04 30.44"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="i o" d="M31.12 18.76 A12.76 12.76 0 0 1 18.36 31.52 A12.76 12.76 0 0 1 5.6 18.76 A12.76 12.76 0 0 1 18.36 6 A12.76 12.76 0 0 1 31.12 18.76 Z"/><path class="i o" d="M27.6 28 L36.84 37.24"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i o" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M31.12 18.76 A12.76 12.76 0 0 1 18.36 31.52 A12.76 12.76 0 0 1 5.6 18.76 A12.76 12.76 0 0 1 18.36 6 A12.76 12.76 0 0 1 31.12 18.76 Z" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M27.6 28 L36.84 37.24" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><circle cx="36.5" cy="43.4" r="2.5" fill="#2F9BFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, -2], hold: 50, material: "whoosh", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
