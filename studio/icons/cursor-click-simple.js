// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "cursor-click-simple",
  label: "Cursor click simple",
  group: "Cursors & actions",
  story: "Pointer clicks, sparks jump out",
  color: "#2F9BFF",
  accent: "#FFC21F",
  body: "ui",
  size: 0.5,
  simple: "cursor-click",
  line: `<g data-part="pointer"><path class="s" d="M18.35 18.35 L43.2 27.1 L32.35 32.35 L27.1 43.2 Z"/></g><g data-part="rays"><path d="M18.5 4.5 V9.5 M4.5 18.5 H9.5 M8.6 8.6 L12.1 12.1 M28.4 8.6 L25.6 11.4 M8.6 28.4 L11.4 25.6"/></g>`,
  glyph: `<g data-part="pointer"><path class="b" d="M18.35 18.35 L43.2 27.1 L32.35 32.35 L27.1 43.2 Z"/></g><g data-part="rays"><path class="i" d="M18.5 4.5 V9.5"/><path class="i" d="M4.5 18.5 H9.5"/><path class="i" d="M8.6 8.6 L12.1 12.1"/><path class="i" d="M28.4 8.6 L25.6 11.4"/><path class="i" d="M8.6 28.4 L11.4 25.6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pointer"><path d="M18.35 18.35 L43.2 27.1 L32.35 32.35 L27.1 43.2 Z" fill="#2F9BFF" stroke="#2F9BFF"/></g><g data-part="rays"><path d="M18.5 4.5 V9.5" fill="none" stroke="#2F9BFF"/><path d="M4.5 18.5 H9.5" fill="none" stroke="#2F9BFF"/><path d="M8.6 8.6 L12.1 12.1" fill="none" stroke="#2F9BFF"/><path d="M28.4 8.6 L25.6 11.4" fill="none" stroke="#2F9BFF"/><path d="M8.6 28.4 L11.4 25.6" fill="none" stroke="#2F9BFF"/></g></g></svg>`,
  parts: {pointer: null, rays: null},
  motion: [{verb: "slide", part: "pointer", by: [-2, -2], hold: 40, material: "switch", sfx: "key"}, {verb: "pop", part: "rays", scale: 1.2, origin: "100% 100%", tone: "none", sfx: "none", delay: 90}],
};
