// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "barcode-link-simple",
  label: "Barcode link simple",
  group: "Checkout actions",
  story: "Scanner reads, links pull tight",
  color: "#14B8A6",
  accent: "#FFC83D",
  body: "paper",
  size: 0.1,
  simple: "barcode-link",
  line: `<g data-part="base"><path class="s n" d="M27.78 29.74 L27.78 8.64 L27.91 8.33 L28.22 8.2 L30.33 8.23 L30.57 8.47 L30.6 8.64 L30.6 26.8 L30.43 27.44 L29.73 28.34 L29.4 28.9 L29.33 29.25 L29.22 29.35 L28.87 29.43 L28.49 29.71 L28.14 29.82 Z"/><path class="s" d="M11.76 8.2 H13.7 A0.44 0.44 0 0 1 14.14 8.64 V34.16 A0.44 0.44 0 0 1 13.7 34.6 H11.76 A0.44 0.44 0 0 1 11.32 34.16 V8.64 A0.44 0.44 0 0 1 11.76 8.2 Z"/><path d="M4.28 8.2 L4.28 34.6 M20.91 8.2 L20.91 34.6 M37.72 8.2 L37.72 22.65"/><path d="M27.78 29.95 L27.78 8.64 L27.81 8.47 L27.91 8.33 L28.05 8.23 L28.22 8.2 L30.16 8.2 L30.33 8.23 L30.47 8.33 L30.57 8.47 L30.6 8.64 L30.6 26.97"/></g><g data-part="mark"><path class="liq" d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8 M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M28.22 8.2 H30.16 A0.44 0.44 0 0 1 30.6 8.64 V34.16 A0.44 0.44 0 0 1 30.16 34.6 H28.22 A0.44 0.44 0 0 1 27.78 34.16 V8.64 A0.44 0.44 0 0 1 28.22 8.2 Z"/><path class="b" d="M11.76 8.2 H13.7 A0.44 0.44 0 0 1 14.14 8.64 V34.16 A0.44 0.44 0 0 1 13.7 34.6 H11.76 A0.44 0.44 0 0 1 11.32 34.16 V8.64 A0.44 0.44 0 0 1 11.76 8.2 Z"/><path class="i" d="M4.28 8.2 V34.6"/><path class="i" d="M20.91 8.2 V34.6"/><path class="i" d="M37.72 8.2 V34.6"/></g><path class="gap i" d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8"/><path class="gap i" d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2"/><g data-part="mark"><path class="i" d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8"/><path class="i" d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M28.22 8.2 H30.16 A0.44 0.44 0 0 1 30.6 8.64 V34.16 A0.44 0.44 0 0 1 30.16 34.6 H28.22 A0.44 0.44 0 0 1 27.78 34.16 V8.64 A0.44 0.44 0 0 1 28.22 8.2 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M11.76 8.2 H13.7 A0.44 0.44 0 0 1 14.14 8.64 V34.16 A0.44 0.44 0 0 1 13.7 34.6 H11.76 A0.44 0.44 0 0 1 11.32 34.16 V8.64 A0.44 0.44 0 0 1 11.76 8.2 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M4.28 8.2 V34.6" fill="none" stroke="#14B8A6"/><path d="M20.91 8.2 V34.6" fill="none" stroke="#14B8A6"/><path d="M37.72 8.2 V34.6" fill="none" stroke="#14B8A6"/></g><path d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M35.2 31.6 L36.9 29.9 A4.4 4.4 0 0 1 43.1 36.1 L41.4 37.8" fill="none" stroke="#FFC83D"/><path d="M37.8 41.4 L36.1 43.1 A4.4 4.4 0 0 1 29.9 36.9 L31.6 35.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 1.6], hold: 50, sfx: "beep", part: "base"}, {part: "mark", verb: "pop", scale: 1.3, beats: 2, gap: 130, sfx: "clink", delay: 150}],
};
