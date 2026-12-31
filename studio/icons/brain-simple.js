// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "brain-simple",
  label: "Brain simple",
  group: "Body",
  story: "Has a thought",
  color: "#FF5C93",
  accent: "#8B5CF6",
  body: "creature",
  size: 1.2,
  simple: "brain",
  line: `<g data-part="right"><path class="s" d="M24 11 A5.5 5.5 0 0 1 34.7 11.5 A7 7 0 0 1 40.2 20 A7.5 7.5 0 0 1 39.7 31 A7 7 0 0 1 32.5 38.3 A4.8 4.8 0 0 1 24 37 Z"/><path d="M33.2 20.5 A6 6 0 0 0 33.2 29"/></g><g data-part="left"><path class="s" d="M24 11 A5.5 5.5 0 0 0 13.3 11.5 A7 7 0 0 0 7.8 20 A7.5 7.5 0 0 0 8.3 31 A7 7 0 0 0 15.5 38.3 A4.8 4.8 0 0 0 24 37 Z"/><path d="M14.8 20.5 A6 6 0 0 1 14.8 29"/></g>`,
  glyph: `<g data-part="right"><path class="b" d="M24 11 A5.5 5.5 0 0 1 34.7 11.5 A7 7 0 0 1 40.2 20 A7.5 7.5 0 0 1 39.7 31 A7 7 0 0 1 32.5 38.3 A4.8 4.8 0 0 1 24 37 Z"/><path class="ko i" d="M33.2 20.5 A6 6 0 0 0 33.2 29"/></g><g data-part="left"><path class="gap b" d="M24 11 A5.5 5.5 0 0 0 13.3 11.5 A7 7 0 0 0 7.8 20 A7.5 7.5 0 0 0 8.3 31 A7 7 0 0 0 15.5 38.3 A4.8 4.8 0 0 0 24 37 Z"/><path class="b" d="M24 11 A5.5 5.5 0 0 0 13.3 11.5 A7 7 0 0 0 7.8 20 A7.5 7.5 0 0 0 8.3 31 A7 7 0 0 0 15.5 38.3 A4.8 4.8 0 0 0 24 37 Z"/><path class="ko i" d="M14.8 20.5 A6 6 0 0 1 14.8 29"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="right"><path d="M24 11 A5.5 5.5 0 0 1 34.7 11.5 A7 7 0 0 1 40.2 20 A7.5 7.5 0 0 1 39.7 31 A7 7 0 0 1 32.5 38.3 A4.8 4.8 0 0 1 24 37 Z" fill="#FF5C93" stroke="#FF5C93"/><path d="M33.2 20.5 A6 6 0 0 0 33.2 29" fill="none" stroke="#fff"/></g><g data-part="left"><path d="M24 11 A5.5 5.5 0 0 0 13.3 11.5 A7 7 0 0 0 7.8 20 A7.5 7.5 0 0 0 8.3 31 A7 7 0 0 0 15.5 38.3 A4.8 4.8 0 0 0 24 37 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M24 11 A5.5 5.5 0 0 0 13.3 11.5 A7 7 0 0 0 7.8 20 A7.5 7.5 0 0 0 8.3 31 A7 7 0 0 0 15.5 38.3 A4.8 4.8 0 0 0 24 37 Z" fill="#FF5C93" stroke="#FF5C93"/><path d="M14.8 20.5 A6 6 0 0 1 14.8 29" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {right: null, left: null},
  motion: [{verb: "pop", part: "left", scale: 1.08, sfx: "bubble"}, {verb: "pop", part: "right", scale: 1.08, sfx: "none", delay: 110}],
};
