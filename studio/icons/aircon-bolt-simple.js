// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "aircon-bolt-simple",
  label: "Air conditioner bolt simple",
  group: "Room & key actions",
  story: "Cool air blows, bolt zaps",
  color: "#2FB4D6",
  accent: "#FFC83D",
  body: "plastic",
  size: 1.4,
  simple: "aircon-bolt",
  line: `<g data-part="base"><path class="s" d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V18.32 A4.4 4.4 0 0 1 33.76 22.72 H8.24 A4.4 4.4 0 0 1 3.84 18.32 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z"/><path d="M11.32 15.68 H30.68"/><path d="M11.32 29.32 L11.24 30.21 L10.95 31.14 L10.51 31.94 L9.4 33.6 L8.98 34.49 L8.76 35.34 L8.68 36.36 M21 29.32 L21 36.36"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V18.32 A4.4 4.4 0 0 1 33.76 22.72 H8.24 A4.4 4.4 0 0 1 3.84 18.32 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z"/><path class="i" d="M11.32 29.32 C11.32 32.4 8.68 32.84 8.68 36.36"/><path class="i" d="M21 29.32 V36.36"/><path class="i" d="M30.68 29.32 C30.68 32.4 33.32 32.84 33.32 36.36"/><path class="ko i" d="M11.32 15.68 H30.68"/></g><path class="gap i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 6.44 H33.76 A4.4 4.4 0 0 1 38.16 10.84 V18.32 A4.4 4.4 0 0 1 33.76 22.72 H8.24 A4.4 4.4 0 0 1 3.84 18.32 V10.84 A4.4 4.4 0 0 1 8.24 6.44 Z" fill="#2FB4D6" stroke="#2FB4D6"/><path d="M11.32 29.32 C11.32 32.4 8.68 32.84 8.68 36.36" fill="none" stroke="#2FB4D6"/><path d="M21 29.32 V36.36" fill="none" stroke="#2FB4D6"/><path d="M30.68 29.32 C30.68 32.4 33.32 32.84 33.32 36.36" fill="none" stroke="#2FB4D6"/><path d="M11.32 15.68 H30.68" fill="none" stroke="#fff"/></g><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, 1.6], hold: 50, sfx: "wind", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
