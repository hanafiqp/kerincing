// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "barcode-off-simple",
  label: "Barcode off simple",
  group: "Checkout actions",
  story: "Scanner reads, line strikes it out",
  color: "#14B8A6",
  accent: "#FF5263",
  body: "paper",
  size: 0.1,
  simple: "barcode-off",
  line: `<g data-part="base"><path class="s n" d="M16.2 25.5 L16.16 38.69 L15.89 38.96 L15.7 39 L13.5 39 L13.15 38.85 L13 38.5 L13 22.5 L13.78 22.74 L14.13 23.17 L15 23.95 L16.19 25.19 Z"/><path class="s n" d="M31.7 22.5 L31.74 9.31 L31.85 9.15 L32.2 9 L34.4 9 L34.75 9.15 L34.86 9.31 L34.9 25.5 L34.32 25.28 L33.95 24.97 L31.81 22.8 Z"/><path d="M5 14.25 L5 39 M23.9 9 L23.9 14.75 M23.9 33 L23.9 39 M43 9 L43 33.75"/><path d="M16.2 25.25 L16.2 38.5 L16.16 38.69 L16.05 38.85 L15.89 38.96 L15.7 39 L13.5 39 L13.31 38.96 L13.15 38.85 L13.04 38.69 L13 38.5 L13 22.25"/><path d="M31.7 22.5 L31.7 9.5 L31.74 9.31 L31.85 9.15 L32.01 9.04 L32.2 9 L34.4 9 L34.59 9.04 L34.75 9.15 L34.86 9.31 L34.9 9.5 L34.9 25.75"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M13.5 9 H15.7 A0.5 0.5 0 0 1 16.2 9.5 V38.5 A0.5 0.5 0 0 1 15.7 39 H13.5 A0.5 0.5 0 0 1 13 38.5 V9.5 A0.5 0.5 0 0 1 13.5 9 Z"/><path class="b" d="M32.2 9 H34.4 A0.5 0.5 0 0 1 34.9 9.5 V38.5 A0.5 0.5 0 0 1 34.4 39 H32.2 A0.5 0.5 0 0 1 31.7 38.5 V9.5 A0.5 0.5 0 0 1 32.2 9 Z"/><path class="i" d="M5 9 V39"/><path class="i" d="M23.9 9 V39"/><path class="i" d="M43 9 V39"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M13.5 9 H15.7 A0.5 0.5 0 0 1 16.2 9.5 V38.5 A0.5 0.5 0 0 1 15.7 39 H13.5 A0.5 0.5 0 0 1 13 38.5 V9.5 A0.5 0.5 0 0 1 13.5 9 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M32.2 9 H34.4 A0.5 0.5 0 0 1 34.9 9.5 V38.5 A0.5 0.5 0 0 1 34.4 39 H32.2 A0.5 0.5 0 0 1 31.7 38.5 V9.5 A0.5 0.5 0 0 1 32.2 9 Z" fill="#14B8A6" stroke="#14B8A6"/><path d="M5 9 V39" fill="none" stroke="#14B8A6"/><path d="M23.9 9 V39" fill="none" stroke="#14B8A6"/><path d="M43 9 V39" fill="none" stroke="#14B8A6"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 1.6], hold: 50, sfx: "beep", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
