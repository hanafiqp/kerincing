// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "vacuum-x-simple",
  label: "Vacuum cleaner x simple",
  group: "Laundry & cleaning actions",
  story: "Vacuum hums, x shakes no",
  color: "#FD7E14",
  accent: "#FF5263",
  body: "plastic",
  size: 1,
  simple: "vacuum-x",
  line: `<g data-part="base"><path class="s" d="M3.84 32.84 V28.88 A8.8 8.8 0 0 1 12.64 20.08 H13.96 A8.8 8.8 0 0 1 22.76 28.88 V32.84 Z"/><path d="M13.96 20.08 V11.72 A6.42 6.42 0 0 1 26.63 10.14"/><circle class="pt" cx="8.68" cy="37.24" r="2.6"/><circle class="pt" cx="17.92" cy="37.24" r="2.6"/><path d="M26.63 10.14 L30.09 25.14"/></g><g data-part="mark"><path class="liq" d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M3.84 32.84 V28.88 A8.8 8.8 0 0 1 12.64 20.08 H13.96 A8.8 8.8 0 0 1 22.76 28.88 V32.84 Z"/><path class="i" d="M13.96 20.08 V11.72 A6.42 6.42 0 0 1 26.63 10.14"/><path class="i" d="M26.63 10.14 L32.88 37.24"/><path class="i" d="M27.6 37.24 H38.16"/><circle class="pt" cx="8.68" cy="37.24" r="2.6"/><circle class="pt" cx="17.92" cy="37.24" r="2.6"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M3.84 32.84 V28.88 A8.8 8.8 0 0 1 12.64 20.08 H13.96 A8.8 8.8 0 0 1 22.76 28.88 V32.84 Z" fill="#FD7E14" stroke="#FD7E14"/><path d="M13.96 20.08 V11.72 A6.42 6.42 0 0 1 26.63 10.14" fill="none" stroke="#FD7E14"/><path d="M26.63 10.14 L32.88 37.24" fill="none" stroke="#FD7E14"/><path d="M27.6 37.24 H38.16" fill="none" stroke="#FD7E14"/><circle cx="8.68" cy="37.24" r="2.6" fill="#FD7E14"/><circle cx="17.92" cy="37.24" r="2.6" fill="#FD7E14"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#FF5263"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, sfx: "motor", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
