// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "paw-print-off-simple",
  label: "Paw print off simple",
  group: "Everyday actions",
  story: "Paw pads, line strikes it out",
  color: "#F59E42",
  accent: "#FF5263",
  body: "creature",
  size: 0.2,
  simple: "paw-print-off",
  line: `<g data-part="base"><path class="s n" d="M16.32 25.86 L15.34 26.93 L14.45 28.08 L13.65 29.29 L12.96 30.54 L12.39 31.81 L11.95 33.09 L11.54 35.19 L11.51 36.51 L11.62 37.49 L11.84 38.39 L12.34 39.59 L12.79 40.28 L13.33 40.89 L13.94 41.41 L14.99 42.01 L15.77 42.28 L16.61 42.44 L18.02 42.48 L19.44 42.26 L22.51 41.44 L24 41.3 L25.49 41.44 L28.56 42.26 L29.48 42.43 L30.95 42.49 L31.82 42.37 L32.63 42.16 L29.79 38.81 L23.54 32.59 L23 31.94 L21.68 30.6 L20.9 29.94 L20.27 29.2 L19.57 28.62 L17.97 26.92 L17.14 26.19 Z"/><circle class="pt" cx="8" cy="22" r="4"/><circle class="pt" cx="31" cy="10" r="4.4"/><circle class="pt" cx="40" cy="22" r="4"/><path d="M16.49 25.69 L15.66 26.57 L14.89 27.5 L14.04 28.68 L13.41 29.7 L12.85 30.75 L12.39 31.81 L12.01 32.88 L11.73 33.94 L11.56 34.98 L11.5 35.8 L11.53 36.78 L11.68 37.75 L11.93 38.65 L12.28 39.46 L12.72 40.19 L13.26 40.82 L14.04 41.48 L14.94 41.99 L15.94 42.32 L17.04 42.49 L18.02 42.48 L18.99 42.36 L22.28 41.49 L22.98 41.37 L23.74 41.3 L24.52 41.32 L25.49 41.44 L26.39 41.65 L28.56 42.26 L29.73 42.46 L30.5 42.5 L31.41 42.44 L32.06 42.32 L32.87 42.07"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M24 22 C18 22 11.5 30 11.5 36 C11.5 40 14 42.5 17.5 42.5 C20 42.5 21.5 41.3 24 41.3 S28 42.5 30.5 42.5 C34 42.5 36.5 40 36.5 36 C36.5 30 30 22 24 22 Z"/><circle class="pt" cx="8" cy="22" r="4"/><circle class="pt" cx="17" cy="10" r="4.4"/><circle class="pt" cx="31" cy="10" r="4.4"/><circle class="pt" cx="40" cy="22" r="4"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M24 22 C18 22 11.5 30 11.5 36 C11.5 40 14 42.5 17.5 42.5 C20 42.5 21.5 41.3 24 41.3 S28 42.5 30.5 42.5 C34 42.5 36.5 40 36.5 36 C36.5 30 30 22 24 22 Z" fill="#F59E42" stroke="#F59E42"/><circle cx="8" cy="22" r="4" fill="#F59E42"/><circle cx="17" cy="10" r="4.4" fill="#F59E42"/><circle cx="31" cy="10" r="4.4" fill="#F59E42"/><circle cx="40" cy="22" r="4" fill="#F59E42"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2.4], hold: 50, sfx: "step", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
