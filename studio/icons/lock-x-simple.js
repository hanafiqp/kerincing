// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "lock-x-simple",
  label: "Lock x simple",
  group: "Access",
  story: "Shackle springs, x shakes no",
  color: "#F43F5E",
  body: "metal",
  size: 0.7,
  simple: "lock-x",
  line: `<g data-part="bow"><path class="s n" d="M25 40.5 L9.53 40.48 L8.61 40.28 L7.75 39.9 L6.66 39.01 L5.89 37.83 L5.6 36.94 L5.5 36 L5.5 23 L5.6 22.06 L6.1 20.75 L6.99 19.66 L7.75 19.1 L8.61 18.72 L10 18.5 L32 18.5 L33.39 18.72 L34.25 19.1 L35.01 19.66 L35.9 20.75 L36.4 22.06 L36.5 23 L36.5 27 L35.75 26.8 L34.88 26.11 L33.93 25.6 L32.92 25.27 L31.88 25.13 L30.86 25.16 L28.86 25.67 L27.17 26.82 L25.97 28.46 L25.55 29.39 L25.21 30.34 L25.13 31.38 L25.42 33.44 L25.89 34.43 L26.45 35.34 L27.17 36.16 L27.65 36.86 L26.89 37.6 L26.19 38.46 L25.66 39.4 Z"/><path d="M25.25 40.5 L9.76 40.49 L9.03 40.39 L8.11 40.08 L7.47 39.72 L6.73 39.09 L6.28 38.53 L5.82 37.67 L5.56 36.73 L5.5 36 L5.51 22.76 L5.61 22.03 L5.82 21.33 L6.14 20.68 L6.57 20.09 L7.28 19.42 L8.11 18.92 L8.8 18.66 L9.76 18.51 L32 18.5 L32.97 18.61 L33.44 18.74 L34.11 19.02 L34.91 19.57 L35.43 20.09 L35.72 20.47 L36.18 21.33 L36.39 22.03 L36.49 22.76 L36.5 27.25"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><g data-part="mark"><path d="M31.5 31.5 L42 42 M42 31.5 L31.5 42"/></g>`,
  glyph: `<g data-part="bow"><path class="b" d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z"/><path class="i" d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5"/></g><path class="gap i" d="M31.5 31.5 L42 42"/><path class="gap i" d="M42 31.5 L31.5 42"/><g data-part="mark"><path class="i" d="M31.5 31.5 L42 42"/><path class="i" d="M42 31.5 L31.5 42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bow"><path d="M10 18.5 H32 A4.5 4.5 0 0 1 36.5 23 V36 A4.5 4.5 0 0 1 32 40.5 H10 A4.5 4.5 0 0 1 5.5 36 V23 A4.5 4.5 0 0 1 10 18.5 Z" fill="#F43F5E" stroke="#F43F5E"/><path d="M12.5 18.5 V13 A8.5 8.5 0 0 1 29.5 13 V18.5" fill="none" stroke="#F43F5E"/></g><path d="M31.5 31.5 L42 42" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M31.5 31.5 L42 42" fill="none" stroke="#F43F5E"/><path d="M42 31.5 L31.5 42" fill="none" stroke="#F43F5E"/></g></g></svg>`,
  parts: {bow: null, mark: null},
  motion: [{verb: "slide", part: "bow", by: [0, -3.6], hold: 260, material: "switch"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], style: "rattle", amp: 16, cycles: 3, tone: "none", sfx: "deny", delay: 150}],
};
