// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "vacuum-simple",
  label: "Vacuum cleaner simple",
  group: "Housekeeping",
  story: "Swings",
  color: "#FD7E14",
  simple: "vacuum",
  line: `<path class="s" d="M4.5 37 V32.5 A10 10 0 0 1 14.5 22.5 H16 A10 10 0 0 1 26 32.5 V37 Z"/><path d="M16 22.5 V13 A7.3 7.3 0 0 1 30.4 11.2"/><circle class="pt" cx="10" cy="42" r="2.6"/><circle class="pt" cx="20.5" cy="42" r="2.6"/><g data-part="wand"><path d="M30.4 11.2 L37.5 42 M31.5 42 H43.5"/></g>`,
  glyph: `<path class="b" d="M4.5 37 V32.5 A10 10 0 0 1 14.5 22.5 H16 A10 10 0 0 1 26 32.5 V37 Z"/><path class="i" d="M16 22.5 V13 A7.3 7.3 0 0 1 30.4 11.2"/><g data-part="wand"><path class="i" d="M30.4 11.2 L37.5 42"/><path class="i" d="M31.5 42 H43.5"/></g><circle class="pt" cx="10" cy="42" r="2.6"/><circle class="pt" cx="20.5" cy="42" r="2.6"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><path d="M4.5 37 V32.5 A10 10 0 0 1 14.5 22.5 H16 A10 10 0 0 1 26 32.5 V37 Z" fill="#FD7E14" stroke="#FD7E14"/><path d="M16 22.5 V13 A7.3 7.3 0 0 1 30.4 11.2" fill="none" stroke="#FD7E14"/><g data-part="wand"><path d="M30.4 11.2 L37.5 42" fill="none" stroke="#FD7E14"/><path d="M31.5 42 H43.5" fill="none" stroke="#FD7E14"/></g><circle cx="10" cy="42" r="2.6" fill="#FD7E14"/><circle cx="20.5" cy="42" r="2.6" fill="#FD7E14"/></g></svg>`,
  parts: {wand: null},
  motion: [{verb: "ring", part: "wand", pivot: [30.4, 11.2], amp: 6, cycles: 3, tone: "none", sfx: "motor"}],
};
