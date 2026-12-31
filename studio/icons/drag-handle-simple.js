// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "drag-handle-simple",
  label: "Drag handle simple",
  group: "Cursors & actions",
  story: "Grip dots roll up, row by row",
  color: "#8B5CF6",
  body: "ui",
  size: 0.4,
  simple: "drag-handle",
  line: `<g data-part="top"><circle class="pt" cx="17" cy="8.5" r="3.5"/><circle class="pt" cx="31" cy="8.5" r="3.5"/></g><g data-part="middle"><circle class="pt" cx="17" cy="24" r="3.5"/><circle class="pt" cx="31" cy="24" r="3.5"/></g><g data-part="bottom"><circle class="pt" cx="17" cy="39.5" r="3.5"/><circle class="pt" cx="31" cy="39.5" r="3.5"/></g>`,
  glyph: `<g data-part="top"><circle class="pt" cx="17" cy="8.5" r="3.5"/><circle class="pt" cx="31" cy="8.5" r="3.5"/></g><g data-part="middle"><circle class="pt" cx="17" cy="24" r="3.5"/><circle class="pt" cx="31" cy="24" r="3.5"/></g><g data-part="bottom"><circle class="pt" cx="17" cy="39.5" r="3.5"/><circle class="pt" cx="31" cy="39.5" r="3.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="top"><circle cx="17" cy="8.5" r="3.5" fill="#8B5CF6"/><circle cx="31" cy="8.5" r="3.5" fill="#8B5CF6"/></g><g data-part="middle"><circle cx="17" cy="24" r="3.5" fill="#8B5CF6"/><circle cx="31" cy="24" r="3.5" fill="#8B5CF6"/></g><g data-part="bottom"><circle cx="17" cy="39.5" r="3.5" fill="#8B5CF6"/><circle cx="31" cy="39.5" r="3.5" fill="#8B5CF6"/></g></g></svg>`,
  parts: {top: null, middle: null, bottom: null},
  motion: [{verb: "slide", part: "top", by: [0, -2.6], hold: 120, material: "switch", delay: 0, sfx: "dots"}, {verb: "slide", part: "middle", by: [0, -2.6], hold: 120, material: "switch", delay: 90, sfx: "none"}, {verb: "slide", part: "bottom", by: [0, -2.6], hold: 120, material: "switch", delay: 180, sfx: "none"}],
};
