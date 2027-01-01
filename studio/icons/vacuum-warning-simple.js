// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "vacuum-warning-simple",
  label: "Vacuum cleaner warning simple",
  group: "Laundry & cleaning actions",
  story: "Vacuum hums, warning wobbles",
  color: "#FD7E14",
  accent: "#FF5263",
  body: "plastic",
  size: 1,
  simple: "vacuum-warning",
  line: `<g data-part="base"><path class="s" d="M3.84 32.84 V28.88 A8.8 8.8 0 0 1 12.64 20.08 H13.96 A8.8 8.8 0 0 1 22.76 28.88 V32.84 Z"/><path d="M13.96 20.08 V11.72 A6.42 6.42 0 0 1 26.63 10.14"/><circle class="pt" cx="8.68" cy="37.24" r="2.6"/><circle class="pt" cx="17.92" cy="37.24" r="2.6"/><path d="M26.63 10.14 L30.37 26.35 M27.6 37.24 L30.06 37.24"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 32.84 V28.88 A8.8 8.8 0 0 1 12.64 20.08 H13.96 A8.8 8.8 0 0 1 22.76 28.88 V32.84 Z"/><path class="i" d="M13.96 20.08 V11.72 A6.42 6.42 0 0 1 26.63 10.14"/><path class="i" d="M26.63 10.14 L32.88 37.24"/><path class="i" d="M27.6 37.24 H38.16"/><circle class="pt" cx="8.68" cy="37.24" r="2.6"/><circle class="pt" cx="17.92" cy="37.24" r="2.6"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 32.84 V28.88 A8.8 8.8 0 0 1 12.64 20.08 H13.96 A8.8 8.8 0 0 1 22.76 28.88 V32.84 Z" fill="#FD7E14" stroke="#FD7E14"/><path d="M13.96 20.08 V11.72 A6.42 6.42 0 0 1 26.63 10.14" fill="none" stroke="#FD7E14"/><path d="M26.63 10.14 L32.88 37.24" fill="none" stroke="#FD7E14"/><path d="M27.6 37.24 H38.16" fill="none" stroke="#FD7E14"/><circle cx="8.68" cy="37.24" r="2.6" fill="#FD7E14"/><circle cx="17.92" cy="37.24" r="2.6" fill="#FD7E14"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FF5263"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, sfx: "motor", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
