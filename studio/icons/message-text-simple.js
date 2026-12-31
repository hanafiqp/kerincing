// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-text-simple",
  label: "Message text simple",
  group: "Messages",
  story: "Bubble pops, lines write",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-text",
  line: `<g data-part="bubble"><path class="s" d="M13 7 H35 A7 7 0 0 1 42 14 V29 A7 7 0 0 1 35 36 H23 L13.5 43 V36 H13 A7 7 0 0 1 6 29 V14 A7 7 0 0 1 13 7 Z"/><g data-part="mark"><path d="M15 17.5 H33 M15 26 H26"/></g></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M13 7 H35 A7 7 0 0 1 42 14 V29 A7 7 0 0 1 35 36 H23 L13.5 43 V36 H13 A7 7 0 0 1 6 29 V14 A7 7 0 0 1 13 7 Z"/><g data-part="mark"><path class="ko i" d="M15 17.5 H33"/><path class="ko i" d="M15 26 H26"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M13 7 H35 A7 7 0 0 1 42 14 V29 A7 7 0 0 1 35 36 H23 L13.5 43 V36 H13 A7 7 0 0 1 6 29 V14 A7 7 0 0 1 13 7 Z" fill="#8B6CFF" stroke="#8B6CFF"/><g data-part="mark"><path d="M15 17.5 H33" fill="none" stroke="#fff"/><path d="M15 26 H26" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {bubble: null, mark: "bubble"},
  motion: [{verb: "pop", part: "bubble", scale: 1.08, origin: "20% 100%", sfx: "pop"}, {part: "mark", delay: 150, verb: "slide", by: [2.5, 0], hold: 60, sfx: "write"}],
};
