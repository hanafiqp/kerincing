// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "vacuum-plus-simple",
  label: "Vacuum cleaner plus simple",
  group: "Laundry & cleaning actions",
  story: "Vacuum hums, plus spins in",
  color: "#FD7E14",
  accent: "#5B7CFF",
  body: "plastic",
  size: 1,
  simple: "vacuum-plus",
  line: `<g data-part="base"><path class="s" d="M3.84 32.84 V28.88 A8.8 8.8 0 0 1 12.64 20.08 H13.96 A8.8 8.8 0 0 1 22.76 28.88 V32.84 Z"/><path d="M13.96 20.08 V11.72 A6.42 6.42 0 0 1 26.63 10.14"/><circle class="pt" cx="8.68" cy="37.24" r="2.6"/><circle class="pt" cx="17.92" cy="37.24" r="2.6"/><path d="M26.63 10.14 L30.54 27.08"/></g><g data-part="mark"><path class="liq" d="M36.5 29.5 V43.5 M29.5 36.5 H43.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 32.84 V28.88 A8.8 8.8 0 0 1 12.64 20.08 H13.96 A8.8 8.8 0 0 1 22.76 28.88 V32.84 Z"/><path class="i" d="M13.96 20.08 V11.72 A6.42 6.42 0 0 1 26.63 10.14"/><path class="i" d="M26.63 10.14 L32.88 37.24"/><path class="i" d="M27.6 37.24 H38.16"/><circle class="pt" cx="8.68" cy="37.24" r="2.6"/><circle class="pt" cx="17.92" cy="37.24" r="2.6"/></g><path class="gap i" d="M36.5 29.5 V43.5"/><path class="gap i" d="M29.5 36.5 H43.5"/><g data-part="mark"><path class="i" d="M36.5 29.5 V43.5"/><path class="i" d="M29.5 36.5 H43.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 32.84 V28.88 A8.8 8.8 0 0 1 12.64 20.08 H13.96 A8.8 8.8 0 0 1 22.76 28.88 V32.84 Z" fill="#FD7E14" stroke="#FD7E14"/><path d="M13.96 20.08 V11.72 A6.42 6.42 0 0 1 26.63 10.14" fill="none" stroke="#FD7E14"/><path d="M26.63 10.14 L32.88 37.24" fill="none" stroke="#FD7E14"/><path d="M27.6 37.24 H38.16" fill="none" stroke="#FD7E14"/><circle cx="8.68" cy="37.24" r="2.6" fill="#FD7E14"/><circle cx="17.92" cy="37.24" r="2.6" fill="#FD7E14"/></g><path d="M36.5 29.5 V43.5" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 29.5 V43.5" fill="none" stroke="#5B7CFF"/><path d="M29.5 36.5 H43.5" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, sfx: "motor", part: "base"}, {verb: "spin", part: "mark", pivot: [36.5, 36.5], turns: 1, duration: 520, sfx: "add", delay: 150}],
};
