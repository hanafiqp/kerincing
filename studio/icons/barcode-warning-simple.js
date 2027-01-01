// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "barcode-warning-simple",
  label: "Barcode warning simple",
  group: "Checkout actions",
  story: "Scanner reads, warning wobbles",
  color: "#14B8A6",
  accent: "#FFC83D",
  body: "paper",
  size: 0.1,
  simple: "barcode-warning",
  line: `<g data-part="base"><path class="s n" d="M29.68 34.6 L28.05 34.57 L27.91 34.47 L27.78 34.16 L27.78 8.64 L27.91 8.33 L28.22 8.2 L30.16 8.2 L30.47 8.33 L30.6 8.64 L30.6 25.33 L30.54 26.06 L30.36 26.51 L30.12 28.09 L30.17 34.56 Z"/><path class="s" d="M11.76 8.2 H13.7 A0.44 0.44 0 0 1 14.14 8.64 V34.16 A0.44 0.44 0 0 1 13.7 34.6 H11.76 A0.44 0.44 0 0 1 11.32 34.16 V8.64 A0.44 0.44 0 0 1 11.76 8.2 Z"/><path d="M4.28 8.2 L4.28 34.6 M20.91 8.2 L20.91 34.6 M37.72 8.2 L37.72 21.9"/><path d="M29.92 34.6 L28.22 34.6 L28.05 34.57 L27.91 34.47 L27.81 34.33 L27.78 34.16 L27.78 8.64 L27.81 8.47 L27.91 8.33 L28.05 8.23 L28.22 8.2 L30.16 8.2 L30.33 8.23 L30.47 8.33 L30.57 8.47 L30.6 8.64 L30.6 25.49"/></g><g data-part="mark"><path class="liq" d="M36.5 28.2 V37"/><circle class="pt ac" cx="36.5" cy="43.4" r="2.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M28.22 8.2 H30.16 A0.44 0.44 0 0 1 30.6 8.64 V34.16 A0.44 0.44 0 0 1 30.16 34.6 H28.22 A0.44 0.44 0 0 1 27.78 34.16 V8.64 A0.44 0.44 0 0 1 28.22 8.2 Z"/><path class="b" d="M11.76 8.2 H13.7 A0.44 0.44 0 0 1 14.14 8.64 V34.16 A0.44 0.44 0 0 1 13.7 34.6 H11.76 A0.44 0.44 0 0 1 11.32 34.16 V8.64 A0.44 0.44 0 0 1 11.76 8.2 Z"/><path class="i" d="M4.28 8.2 V34.6"/><path class="i" d="M20.91 8.2 V34.6"/><path class="i" d="M37.72 8.2 V34.6"/></g><path class="gap i" d="M36.5 28.2 V37"/><path class="gap b" d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z"/><g data-part="mark"><path class="i" d="M36.5 28.2 V37"/><circle class="pt" cx="36.5" cy="43.4" r="2.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M28.22 8.2 H30.16 A0.44 0.44 0 0 1 30.6 8.64 V34.16 A0.44 0.44 0 0 1 30.16 34.6 H28.22 A0.44 0.44 0 0 1 27.78 34.16 V8.64 A0.44 0.44 0 0 1 28.22 8.2 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M11.76 8.2 H13.7 A0.44 0.44 0 0 1 14.14 8.64 V34.16 A0.44 0.44 0 0 1 13.7 34.6 H11.76 A0.44 0.44 0 0 1 11.32 34.16 V8.64 A0.44 0.44 0 0 1 11.76 8.2 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M4.28 8.2 V34.6" fill="none" stroke="#14B8A6"/><path d="M20.91 8.2 V34.6" fill="none" stroke="#14B8A6"/><path d="M37.72 8.2 V34.6" fill="none" stroke="#14B8A6"/></g><path d="M36.5 28.2 V37" fill="none" stroke="#fff" stroke-width="8.8"/><path d="M39 43.4 A2.5 2.5 0 0 1 36.5 45.9 A2.5 2.5 0 0 1 34 43.4 A2.5 2.5 0 0 1 36.5 40.9 A2.5 2.5 0 0 1 39 43.4 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M36.5 28.2 V37" fill="none" stroke="#FFC83D"/><circle cx="36.5" cy="43.4" r="2.5" fill="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 1.6], hold: 50, sfx: "beep", part: "base"}, {verb: "ring", part: "mark", pivot: [36.5, 36.5], amp: 15, cycles: 3, tone: "none", sfx: "alert", delay: 150}],
};
