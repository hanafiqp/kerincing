// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "plug-bolt-simple",
  label: "Plug bolt simple",
  group: "Hardware",
  story: "Plug pulls out, bolt zaps",
  color: "#FFC233",
  accent: "#5B7CFF",
  body: "rubber",
  size: 0.7,
  simple: "plug-bolt",
  line: `<g data-part="base"><path class="s" d="M8.24 13.04 H33.76 V18.76 C33.76 26.24 28.48 30.64 21 30.64 C13.52 30.64 8.24 26.24 8.24 18.76 Z"/><path d="M14.84 4.68 V12.6 M27.16 4.68 V12.6 M21 30.64 V38.56"/></g><g data-part="mark"><path class="liq" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M8.24 13.04 H33.76 V18.76 C33.76 26.24 28.48 30.64 21 30.64 C13.52 30.64 8.24 26.24 8.24 18.76 Z"/><path class="i" d="M14.84 4.68 V12.6"/><path class="i" d="M27.16 4.68 V12.6"/><path class="i" d="M21 30.64 V38.56"/></g><g data-part="mark"><path class="i" d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M8.24 13.04 H33.76 V18.76 C33.76 26.24 28.48 30.64 21 30.64 C13.52 30.64 8.24 26.24 8.24 18.76 Z" fill="#FFC233" stroke="#FFC233"/><path d="M14.84 4.68 V12.6" fill="none" stroke="#FFC233"/><path d="M27.16 4.68 V12.6" fill="none" stroke="#FFC233"/><path d="M21 30.64 V38.56" fill="none" stroke="#FFC233"/></g><g data-part="mark"><path d="M38.8 28 L31.6 36.8 H41.4 L34.2 45.2" fill="none" stroke="#5B7CFF"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -3.4], hold: 50, material: "switch", part: "base"}, {verb: "pop", part: "mark", scale: 1.35, sfx: "zap", delay: 150}],
};
