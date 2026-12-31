// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "download-simple",
  label: "Download simple",
  group: "Interface",
  story: "Arrow drops into the tray, tray dips",
  color: "#14B8A6",
  simple: "download",
  line: `<g data-part="arrow"><path class="liq" d="M24 6v24 M14.5 20.5 24 30l9.5-9.5"/></g><g data-part="tray"><path class="liq" d="M7 29v6.5A6.5 6.5 0 0 0 13.5 42h21a6.5 6.5 0 0 0 6.5-6.5V29"/></g>`,
  glyph: `<g data-part="arrow"><path class="i o" d="M24 6v24"/><path class="i o" d="M14.5 20.5 24 30l9.5-9.5"/></g><g data-part="tray"><path class="i o" d="M7 29v6.5A6.5 6.5 0 0 0 13.5 42h21a6.5 6.5 0 0 0 6.5-6.5V29"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="arrow"><path d="M24 6v24" fill="none" stroke="#14B8A6" stroke-width="4.8"/><path d="M14.5 20.5 24 30l9.5-9.5" fill="none" stroke="#14B8A6" stroke-width="4.8"/></g><g data-part="tray"><path d="M7 29v6.5A6.5 6.5 0 0 0 13.5 42h21a6.5 6.5 0 0 0 6.5-6.5V29" fill="none" stroke="#14B8A6" stroke-width="4.8"/></g></g></svg>`,
  parts: {arrow: null, tray: null},
  motion: [{verb: "slide", sfx: "drop", part: "arrow", by: [0, 5], hold: 240, material: "drawer"}, {verb: "press", sfx: "none", part: "tray", depth: 1.4, delay: 260}],
};
