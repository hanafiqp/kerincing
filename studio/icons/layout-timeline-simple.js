// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-timeline-simple",
  label: "Layout timeline simple",
  group: "Layout",
  story: "Entries light up in order",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "layout-timeline",
  line: `<g data-part="main"><circle class="pt" cx="12" cy="10" r="4"/><circle class="pt" cx="12" cy="24" r="4"/><circle class="pt" cx="12" cy="38" r="4"/></g><g data-part="frame"><path class="liq" d="M23 10 H42 M23 24 H35 M23 38 H42"/></g>`,
  glyph: `<g data-part="main"><circle class="pt" cx="12" cy="10" r="4"/><circle class="pt" cx="12" cy="24" r="4"/><circle class="pt" cx="12" cy="38" r="4"/></g><g data-part="frame"><path class="i o" d="M23 10 H42"/><path class="i o" d="M23 24 H35"/><path class="i o" d="M23 38 H42"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="main"><circle cx="12" cy="10" r="4" fill="#8B6CFF"/><circle cx="12" cy="24" r="4" fill="#8B6CFF"/><circle cx="12" cy="38" r="4" fill="#8B6CFF"/></g><g data-part="frame"><path d="M23 10 H42" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M23 24 H35" fill="none" stroke="#8B6CFF" stroke-width="4.8"/><path d="M23 38 H42" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g></g></svg>`,
  parts: {main: null, frame: null},
  motion: [{verb: "pop", part: "main", scale: 1.24, sfx: "rows"}],
};
