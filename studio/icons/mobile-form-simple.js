// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "mobile-form-simple",
  label: "Mobile form simple",
  group: "Page layouts",
  story: "Fill in and send",
  color: "#FF6FA5",
  accent: "#FFB52E",
  body: "ui",
  size: 0.6,
  simple: "mobile-form",
  line: `<g data-part="frame"><path class="s" d="M17 4 H31 A6 6 0 0 1 37 10 V38 A6 6 0 0 1 31 44 H17 A6 6 0 0 1 11 38 V10 A6 6 0 0 1 17 4 Z"/></g><g data-part="main"><path d="M19 14.5 H29 M19 23 H29"/></g><path d="M22.5 34.5 H25.5"/>`,
  glyph: `<g data-part="frame"><path class="b" d="M17 4 H31 A6 6 0 0 1 37 10 V38 A6 6 0 0 1 31 44 H17 A6 6 0 0 1 11 38 V10 A6 6 0 0 1 17 4 Z"/></g><g data-part="main"><path class="ko i" d="M19 14.5 H29"/><path class="ko i" d="M19 23 H29"/></g><path class="ko i" d="M22.5 34.5 H25.5"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M17 4 H31 A6 6 0 0 1 37 10 V38 A6 6 0 0 1 31 44 H17 A6 6 0 0 1 11 38 V10 A6 6 0 0 1 17 4 Z" fill="#FF6FA5" stroke="#FF6FA5"/></g><g data-part="main"><path d="M19 14.5 H29" fill="none" stroke="#fff"/><path d="M19 23 H29" fill="none" stroke="#fff"/></g><path d="M22.5 34.5 H25.5" fill="none" stroke="#fff"/></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "slide", part: "main", by: [0, 1.4], hold: 50, sfx: "key"}],
};
