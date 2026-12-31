// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "resize-width-simple",
  label: "Resize width simple",
  group: "Arrow ways",
  story: "Stretches to both walls",
  color: "#2F9BFF",
  body: "ui",
  size: 0.8,
  simple: "resize-width",
  line: `<g data-part="walls"><path class="liq" d="M6 8.3 L6 39.7"/><path class="liq" d="M42 8.3 L42 39.7"/></g><g data-part="arrow"><path class="liq" d="M13.6 24 L34.4 24 M20.59 30.99 L13.6 24 L20.59 17.01 M27.41 30.99 L32.99 25.41 Q34.4 24 32.99 22.59 L27.41 17.01"/></g>`,
  glyph: `<g data-part="walls"><path class="i o" d="M6 8.3 L6 39.7"/><path class="i o" d="M42 8.3 L42 39.7"/></g><g data-part="arrow"><path class="i o" d="M13.6 24 L34.4 24"/><path class="i o" d="M20.59 30.99 L13.6 24 L20.59 17.01"/><path class="i o" d="M27.41 30.99 L32.99 25.41 Q34.4 24 32.99 22.59 L27.41 17.01"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="walls"><path d="M6 8.3 L6 39.7" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M42 8.3 L42 39.7" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g><g data-part="arrow"><path d="M13.6 24 L34.4 24" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M20.59 30.99 L13.6 24 L20.59 17.01" fill="none" stroke="#2F9BFF" stroke-width="4.8"/><path d="M27.41 30.99 L32.99 25.41 Q34.4 24 32.99 22.59 L27.41 17.01" fill="none" stroke="#2F9BFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {walls: null, arrow: null},
  motion: [{verb: "pop", part: "arrow", scale: 1.14, tone: "none", sfx: "grow"}],
};
