// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "layout-chat-simple",
  label: "Layout chat simple",
  group: "Layout",
  story: "A message slides in",
  color: "#3F9BFF",
  accent: "#FFB52E",
  body: "ui",
  size: 1,
  simple: "layout-chat",
  line: `<g data-part="frame"><path class="s" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path d="M17 6 V42 M25 16.5 H31.5 M25 24 H35"/></g><g data-part="main"><path d="M28.5 32 H35"/></g>`,
  glyph: `<g data-part="frame"><path class="b" d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z"/><path class="ko i" d="M17 6 V42"/><path class="ko i" d="M25 16.5 H31.5"/><path class="ko i" d="M25 24 H35"/></g><g data-part="main"><path class="ko i" d="M28.5 32 H35"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="frame"><path d="M10 6 H38 A5 5 0 0 1 43 11 V37 A5 5 0 0 1 38 42 H10 A5 5 0 0 1 5 37 V11 A5 5 0 0 1 10 6 Z" fill="#3F9BFF" stroke="#3F9BFF"/><path d="M17 6 V42" fill="none" stroke="#fff"/><path d="M25 16.5 H31.5" fill="none" stroke="#fff"/><path d="M25 24 H35" fill="none" stroke="#fff"/></g><g data-part="main"><path d="M28.5 32 H35" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {frame: null, main: null},
  motion: [{verb: "slide", part: "main", by: [-2, 0], hold: 50, sfx: "sent"}],
};
