// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "resize-height-simple",
  label: "Resize height simple",
  group: "Arrow ways",
  story: "Stretches to floor and ceiling",
  color: "#3CCB6C",
  body: "ui",
  size: 0.8,
  simple: "resize-height",
  line: `<g data-part="walls"><path class="liq" d="M39.7 6 L8.3 6"/><path class="liq" d="M39.7 42 L8.3 42"/></g><g data-part="arrow"><path class="liq" d="M24 13.6 L24 34.4 M17.01 20.59 L24 13.6 L30.99 20.59 M17.01 27.41 L22.59 32.99 Q24 34.4 25.41 32.99 L30.99 27.41"/></g>`,
  glyph: `<g data-part="walls"><path class="i o" d="M39.7 6 L8.3 6"/><path class="i o" d="M39.7 42 L8.3 42"/></g><g data-part="arrow"><path class="i o" d="M24 13.6 L24 34.4"/><path class="i o" d="M17.01 20.59 L24 13.6 L30.99 20.59"/><path class="i o" d="M17.01 27.41 L22.59 32.99 Q24 34.4 25.41 32.99 L30.99 27.41"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="walls"><path d="M39.7 6 L8.3 6" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M39.7 42 L8.3 42" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g><g data-part="arrow"><path d="M24 13.6 L24 34.4" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M17.01 20.59 L24 13.6 L30.99 20.59" fill="none" stroke="#3CCB6C" stroke-width="4.8"/><path d="M17.01 27.41 L22.59 32.99 Q24 34.4 25.41 32.99 L30.99 27.41" fill="none" stroke="#3CCB6C" stroke-width="4.8"/></g></g></svg>`,
  parts: {walls: null, arrow: null},
  motion: [{verb: "pop", part: "arrow", scale: 1.14, tone: "none", sfx: "grow"}],
};
