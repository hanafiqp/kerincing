// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "arrow-enter-simple",
  label: "Arrow enter simple",
  group: "Arrows & navigation",
  story: "Steps inside",
  color: "#2FC274",
  body: "ui",
  size: 0.2,
  simple: "arrow-enter",
  line: `<g data-part="door"><path class="liq" d="M27 6.4 L37 6.4 Q41 6.4 41 10.4 L41 37.6 Q41 41.6 37 41.6 L27 41.6"/></g><g data-part="arrow"><path class="liq" d="M2.5 24 L23.5 24"/><path class="liq" d="M23.5 24 L30.64 24.13 M17.83 16.59 L30.64 24.13 L17.95 31.52"/></g>`,
  glyph: `<g data-part="door"><path class="i o" d="M27 6.4 L37 6.4 Q41 6.4 41 10.4 L41 37.6 Q41 41.6 37 41.6 L27 41.6"/></g><g data-part="arrow"><path class="i o" d="M2.5 24 L23.5 24"/><path class="i o" d="M23.5 24 L30.64 24.13"/><path class="i o" d="M17.83 16.59 L30.64 24.13 L17.95 31.52"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="door"><path d="M27 6.4 L37 6.4 Q41 6.4 41 10.4 L41 37.6 Q41 41.6 37 41.6 L27 41.6" fill="none" stroke="#2FC274" stroke-width="4.8"/></g><g data-part="arrow"><path d="M2.5 24 L23.5 24" fill="none" stroke="#2FC274" stroke-width="4.8"/><path d="M23.5 24 L30.64 24.13" fill="none" stroke="#2FC274" stroke-width="4.8"/><path d="M17.83 16.59 L30.64 24.13 L17.95 31.52" fill="none" stroke="#2FC274" stroke-width="4.8"/></g></g></svg>`,
  parts: {door: null, arrow: null},
  motion: [{verb: "slide", part: "arrow", by: [4, 0], hold: 50, material: "drawer", sfx: "latch"}],
};
