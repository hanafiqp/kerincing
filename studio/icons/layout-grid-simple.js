// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-grid-simple",
  label: "Grid layout simple",
  group: "Layout",
  story: "Four tiles pop up one by one",
  color: "#4C7DFF",
  accent: "#FFC933",
  body: "ui",
  size: 0.8,
  simple: "layout-grid",
  line: `<g data-part="br"><path class="s" d="M31.5 27.5 H38 A4 4 0 0 1 42 31.5 V38 A4 4 0 0 1 38 42 H31.5 A4 4 0 0 1 27.5 38 V31.5 A4 4 0 0 1 31.5 27.5 Z"/></g><g data-part="tl"><path class="s" d="M10 6 H16.5 A4 4 0 0 1 20.5 10 V16.5 A4 4 0 0 1 16.5 20.5 H10 A4 4 0 0 1 6 16.5 V10 A4 4 0 0 1 10 6 Z"/></g><g data-part="tr"><path class="s" d="M31.5 6 H38 A4 4 0 0 1 42 10 V16.5 A4 4 0 0 1 38 20.5 H31.5 A4 4 0 0 1 27.5 16.5 V10 A4 4 0 0 1 31.5 6 Z"/></g><g data-part="bl"><path class="s" d="M10 27.5 H16.5 A4 4 0 0 1 20.5 31.5 V38 A4 4 0 0 1 16.5 42 H10 A4 4 0 0 1 6 38 V31.5 A4 4 0 0 1 10 27.5 Z"/></g>`,
  glyph: `<g data-part="br"><path class="b" d="M31.5 27.5 H38 A4 4 0 0 1 42 31.5 V38 A4 4 0 0 1 38 42 H31.5 A4 4 0 0 1 27.5 38 V31.5 A4 4 0 0 1 31.5 27.5 Z"/></g><g data-part="tl"><path class="b" d="M10 6 H16.5 A4 4 0 0 1 20.5 10 V16.5 A4 4 0 0 1 16.5 20.5 H10 A4 4 0 0 1 6 16.5 V10 A4 4 0 0 1 10 6 Z"/></g><g data-part="tr"><path class="b" d="M31.5 6 H38 A4 4 0 0 1 42 10 V16.5 A4 4 0 0 1 38 20.5 H31.5 A4 4 0 0 1 27.5 16.5 V10 A4 4 0 0 1 31.5 6 Z"/></g><g data-part="bl"><path class="b" d="M10 27.5 H16.5 A4 4 0 0 1 20.5 31.5 V38 A4 4 0 0 1 16.5 42 H10 A4 4 0 0 1 6 38 V31.5 A4 4 0 0 1 10 27.5 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="br"><path d="M31.5 27.5 H38 A4 4 0 0 1 42 31.5 V38 A4 4 0 0 1 38 42 H31.5 A4 4 0 0 1 27.5 38 V31.5 A4 4 0 0 1 31.5 27.5 Z" fill="#4C7DFF" stroke="#4C7DFF"/></g><g data-part="tl"><path d="M10 6 H16.5 A4 4 0 0 1 20.5 10 V16.5 A4 4 0 0 1 16.5 20.5 H10 A4 4 0 0 1 6 16.5 V10 A4 4 0 0 1 10 6 Z" fill="#4C7DFF" stroke="#4C7DFF"/></g><g data-part="tr"><path d="M31.5 6 H38 A4 4 0 0 1 42 10 V16.5 A4 4 0 0 1 38 20.5 H31.5 A4 4 0 0 1 27.5 16.5 V10 A4 4 0 0 1 31.5 6 Z" fill="#4C7DFF" stroke="#4C7DFF"/></g><g data-part="bl"><path d="M10 27.5 H16.5 A4 4 0 0 1 20.5 31.5 V38 A4 4 0 0 1 16.5 42 H10 A4 4 0 0 1 6 38 V31.5 A4 4 0 0 1 10 27.5 Z" fill="#4C7DFF" stroke="#4C7DFF"/></g></g></svg>`,
  parts: {br: null, tl: null, tr: null, bl: null},
  motion: [{verb: "pop", part: "tl", scale: 1.15, sfx: "dots"}, {verb: "pop", part: "tr", scale: 1.15, sfx: "none", delay: 110}, {verb: "pop", part: "br", scale: 1.15, sfx: "none", delay: 220}, {verb: "pop", part: "bl", scale: 1.15, sfx: "none", delay: 330}],
};
