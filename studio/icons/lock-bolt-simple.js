// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "lock-bolt-simple",
  label: "Lock bolt simple",
  group: "Locks & keys",
  story: "Shackle springs, bolt zaps",
  color: "#F43F5E",
  body: "metal",
  size: 0.7,
  simple: "lock-bolt",
  line: `<g data-part="bow"><path class="s n" d="M26 40.5 L10 40.5 L9.06 40.4 L7.75 39.9 L6.66 39.01 L5.89 37.83 L5.52 36.47 L5.52 22.53 L5.72 21.61 L6.1 20.75 L6.66 19.99 L7.35 19.36 L8.61 18.72 L10 18.5 L32.47 18.52 L33.83 18.89 L35.01 19.66 L35.9 20.75 L36.4 22.06 L35.33 22.65 L34.38 23.47 L33.54 24.35 L28.49 30.61 L26.4 33.08 L25.96 33.81 L25.36 35.43 L25.21 37.15 L25.39 38 L25.92 39.63 Z"/><path d="M26.25 40.5 L9.76 40.49 L9.03 40.39 L8.33 40.18 L7.68 39.86 L6.91 39.27 L6.28 38.53 L5.92 37.89 L5.61 36.97 L5.51 36.24 L5.51 22.76 L5.66 21.8 L6.02 20.89 L6.57 20.09 L7.09 19.57 L7.47 19.28 L8.11 18.92 L8.56 18.74 L9.51 18.53 L32.24 18.51 L32.97 18.61 L33.67 18.82 L34.32 19.14 L34.91 19.57 L35.43 20.09 L35.86 20.68 L36.18 21.33 L36.39 22.03"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="bow"><path class="b" d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z"/><path class="i" d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bow"><path d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z" fill="#F43F5E" stroke="#F43F5E"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5" fill="none" stroke="#F43F5E"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#F43F5E"/></g></g></svg>`,
  parts: {bow: null, mark: null},
  motion: [{verb: "slide", part: "bow", by: [0, -3.6], hold: 260, material: "switch"}, {verb: "pop", part: "mark", scale: 1.25, sfx: "zap", delay: 150}],
};
