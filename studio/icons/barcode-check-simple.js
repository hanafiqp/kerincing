// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "barcode-check-simple",
  label: "Barcode check simple",
  group: "Checkout actions",
  story: "Scanner reads, check lands",
  color: "#14B8A6",
  accent: "#FFC83D",
  body: "paper",
  size: 0.1,
  simple: "barcode-check",
  line: `<g data-part="base"><path class="s n" d="M27.78 30.72 L27.78 8.64 L27.91 8.33 L28.22 8.2 L30.33 8.23 L30.57 8.47 L30.6 8.64 L30.6 30.23 L30.51 30.72 L29.08 30.66 L28.27 30.72 L28.08 30.82 Z"/><path class="s" d="M11.76 8.2 H13.7 A0.44 0.44 0 0 1 14.14 8.64 V34.16 A0.44 0.44 0 0 1 13.7 34.6 H11.76 A0.44 0.44 0 0 1 11.32 34.16 V8.64 A0.44 0.44 0 0 1 11.76 8.2 Z"/><path d="M4.28 8.2 L4.28 34.6 M20.91 8.2 L20.91 34.6 M37.72 8.2 L37.72 28.37"/><path d="M27.78 30.69 L27.78 8.64 L27.81 8.47 L27.91 8.33 L28.05 8.23 L28.95 8.2 L30.33 8.23 L30.47 8.33 L30.57 8.47 L30.6 8.64 L30.6 30.69"/></g><g data-part="mark"><path class="liq" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M28.22 8.2 H30.16 A0.44 0.44 0 0 1 30.6 8.64 V34.16 A0.44 0.44 0 0 1 30.16 34.6 H28.22 A0.44 0.44 0 0 1 27.78 34.16 V8.64 A0.44 0.44 0 0 1 28.22 8.2 Z"/><path class="b" d="M11.76 8.2 H13.7 A0.44 0.44 0 0 1 14.14 8.64 V34.16 A0.44 0.44 0 0 1 13.7 34.6 H11.76 A0.44 0.44 0 0 1 11.32 34.16 V8.64 A0.44 0.44 0 0 1 11.76 8.2 Z"/><path class="i" d="M4.28 8.2 V34.6"/><path class="i" d="M20.91 8.2 V34.6"/><path class="i" d="M37.72 8.2 V34.6"/></g><path class="gap i" d="M29.5 37 L34.5 42 L43.5 31.5"/><g data-part="mark"><path class="i" d="M29.5 37 L34.5 42 L43.5 31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M28.22 8.2 H30.16 A0.44 0.44 0 0 1 30.6 8.64 V34.16 A0.44 0.44 0 0 1 30.16 34.6 H28.22 A0.44 0.44 0 0 1 27.78 34.16 V8.64 A0.44 0.44 0 0 1 28.22 8.2 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M11.76 8.2 H13.7 A0.44 0.44 0 0 1 14.14 8.64 V34.16 A0.44 0.44 0 0 1 13.7 34.6 H11.76 A0.44 0.44 0 0 1 11.32 34.16 V8.64 A0.44 0.44 0 0 1 11.76 8.2 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M4.28 8.2 V34.6" fill="none" stroke="#14B8A6"/><path d="M20.91 8.2 V34.6" fill="none" stroke="#14B8A6"/><path d="M37.72 8.2 V34.6" fill="none" stroke="#14B8A6"/></g><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M29.5 37 L34.5 42 L43.5 31.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 1.6], hold: 50, sfx: "beep", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "success", delay: 150}],
};
