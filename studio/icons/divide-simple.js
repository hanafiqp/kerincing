// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "divide-simple",
  label: "Divide simple",
  group: "Basics",
  story: "Dots hop over the bar",
  color: "#8B6CFF",
  body: "ui",
  size: 0.8,
  simple: "divide",
  line: `<g data-part="bar"><path class="liq" d="M7 24 H41"/></g><g data-part="up"><circle class="pt" cx="24" cy="11.5" r="3"/></g><g data-part="down"><circle class="pt" cx="24" cy="36.5" r="3"/></g>`,
  glyph: `<g data-part="bar"><path class="i o" d="M7 24 H41"/></g><g data-part="up"><circle class="pt" cx="24" cy="11.5" r="3"/></g><g data-part="down"><circle class="pt" cx="24" cy="36.5" r="3"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bar"><path d="M7 24 H41" fill="none" stroke="#8B6CFF" stroke-width="4.8"/></g><g data-part="up"><circle cx="24" cy="11.5" r="3" fill="#8B6CFF"/></g><g data-part="down"><circle cx="24" cy="36.5" r="3" fill="#8B6CFF"/></g></g></svg>`,
  parts: {bar: null, up: null, down: null},
  motion: [{verb: "slide", part: "up", by: [0, -4], hold: 40, sfx: "split"}, {verb: "slide", part: "down", by: [0, 4], hold: 40, delay: 120, sfx: "none"}],
};
