// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-dashboard-simple",
  label: "Dashboard simple",
  group: "Layout",
  story: "Pops",
  color: "#FFB020",
  accent: "#4C7DFF",
  body: "ui",
  size: 0.9,
  simple: "layout-dashboard",
  line: `<g data-part="bar1"><path class="s" d="M10 6 H16.5 A4 4 0 0 1 20.5 10 V22 A4 4 0 0 1 16.5 26 H10 A4 4 0 0 1 6 22 V10 A4 4 0 0 1 10 6 Z"/></g><g data-part="side"><path class="s" d="M31.5 24 H38 A4 4 0 0 1 42 28 V38 A4 4 0 0 1 38 42 H31.5 A4 4 0 0 1 27.5 38 V28 A4 4 0 0 1 31.5 24 Z"/></g><g data-part="bar2"><path class="s" d="M31.5 6 H38 A4 4 0 0 1 42 10 V13 A4 4 0 0 1 38 17 H31.5 A4 4 0 0 1 27.5 13 V10 A4 4 0 0 1 31.5 6 Z"/></g><g data-part="wide"><path class="s" d="M10 33 H16.5 A4 4 0 0 1 20.5 37 V38 A4 4 0 0 1 16.5 42 H10 A4 4 0 0 1 6 38 V37 A4 4 0 0 1 10 33 Z"/></g>`,
  glyph: `<g data-part="bar1"><path class="b" d="M10 6 H16.5 A4 4 0 0 1 20.5 10 V22 A4 4 0 0 1 16.5 26 H10 A4 4 0 0 1 6 22 V10 A4 4 0 0 1 10 6 Z"/></g><g data-part="side"><path class="b" d="M31.5 24 H38 A4 4 0 0 1 42 28 V38 A4 4 0 0 1 38 42 H31.5 A4 4 0 0 1 27.5 38 V28 A4 4 0 0 1 31.5 24 Z"/></g><g data-part="bar2"><path class="b" d="M31.5 6 H38 A4 4 0 0 1 42 10 V13 A4 4 0 0 1 38 17 H31.5 A4 4 0 0 1 27.5 13 V10 A4 4 0 0 1 31.5 6 Z"/></g><g data-part="wide"><path class="b" d="M10 33 H16.5 A4 4 0 0 1 20.5 37 V38 A4 4 0 0 1 16.5 42 H10 A4 4 0 0 1 6 38 V37 A4 4 0 0 1 10 33 Z"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bar1"><path d="M10 6 H16.5 A4 4 0 0 1 20.5 10 V22 A4 4 0 0 1 16.5 26 H10 A4 4 0 0 1 6 22 V10 A4 4 0 0 1 10 6 Z" fill="#FFB020" stroke="#FFB020"/></g><g data-part="side"><path d="M31.5 24 H38 A4 4 0 0 1 42 28 V38 A4 4 0 0 1 38 42 H31.5 A4 4 0 0 1 27.5 38 V28 A4 4 0 0 1 31.5 24 Z" fill="#FFB020" stroke="#FFB020"/></g><g data-part="bar2"><path d="M31.5 6 H38 A4 4 0 0 1 42 10 V13 A4 4 0 0 1 38 17 H31.5 A4 4 0 0 1 27.5 13 V10 A4 4 0 0 1 31.5 6 Z" fill="#FFB020" stroke="#FFB020"/></g><g data-part="wide"><path d="M10 33 H16.5 A4 4 0 0 1 20.5 37 V38 A4 4 0 0 1 16.5 42 H10 A4 4 0 0 1 6 38 V37 A4 4 0 0 1 10 33 Z" fill="#FFB020" stroke="#FFB020"/></g></g></svg>`,
  parts: {bar1: null, side: null, bar2: null, wide: null},
  motion: [{verb: "pop", part: "bar1", scale: 1.12, sfx: "dots"}, {verb: "pop", part: "bar2", scale: 1.12, sfx: "none", delay: 110}, {verb: "pop", part: "side", scale: 1.12, sfx: "none", delay: 220}, {verb: "pop", part: "wide", scale: 1.12, sfx: "none", delay: 330}],
};
