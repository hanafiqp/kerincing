// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "vacuum-off-simple",
  label: "Vacuum cleaner off simple",
  group: "Laundry & cleaning actions",
  story: "Vacuum hums, line strikes it out",
  color: "#FD7E14",
  accent: "#FF5263",
  body: "plastic",
  size: 1,
  simple: "vacuum-off",
  line: `<g data-part="base"><path class="s n" d="M26 35.5 L26 37 L4.5 37 L4.5 32.5 L4.61 31.03 L5.08 29.13 L5.92 27.36 L6.47 26.54 L7.43 25.43 L8.94 24.19 L10.22 23.46 L11.13 23.08 L13.03 22.61 L14.51 23.51 L17.64 26.67 L18.8 27.73 L19.09 28.1 L19.48 28.39 L19.76 28.79 L24.97 33.95 Z"/><path d="M26 35.25 L26 37 L4.5 37 L4.5 32.25 L4.61 31.01 L4.81 30.03 L5.1 29.08 L5.49 28.16 L5.97 27.29 L6.68 26.27 L7.34 25.52 L8.07 24.84 L9.07 24.1 L9.94 23.6 L11.08 23.1 L12.27 22.75 L13.26 22.58 M17.55 8.39 L18.22 7.65 L18.97 7.01 L19.81 6.48 L20.95 5.98 L21.9 5.73 L22.89 5.61 L23.88 5.62 L24.86 5.76 L25.81 6.04 L26.72 6.44 L27.76 7.11 L28.5 7.77 L29.15 8.52 L29.68 9.36 L30.11 10.25 L30.4 11.2"/><circle class="pt" cx="10" cy="42" r="2.6"/><circle class="pt" cx="20.5" cy="42" r="2.6"/><path d="M30.4 11.2 L33.42 24.3"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M4.5 37 V32.5 A10 10 0 0 1 14.5 22.5 H16 A10 10 0 0 1 26 32.5 V37 Z"/><path class="i" d="M16 22.5 V13 A7.3 7.3 0 0 1 30.4 11.2"/><path class="i" d="M30.4 11.2 L37.5 42"/><path class="i" d="M31.5 42 H43.5"/><circle class="pt" cx="10" cy="42" r="2.6"/><circle class="pt" cx="20.5" cy="42" r="2.6"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M4.5 37 V32.5 A10 10 0 0 1 14.5 22.5 H16 A10 10 0 0 1 26 32.5 V37 Z" fill="#FD7E14" stroke="#FD7E14"/><path d="M16 22.5 V13 A7.3 7.3 0 0 1 30.4 11.2" fill="none" stroke="#FD7E14"/><path d="M30.4 11.2 L37.5 42" fill="none" stroke="#FD7E14"/><path d="M31.5 42 H43.5" fill="none" stroke="#FD7E14"/><circle cx="10" cy="42" r="2.6" fill="#FD7E14"/><circle cx="20.5" cy="42" r="2.6" fill="#FD7E14"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [-3, 0], hold: 50, sfx: "motor", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
