// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-plus-simple",
  label: "Message plus simple",
  group: "Messages",
  story: "Bubble pops, plus spins in",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-plus",
  line: `<g data-part="bubble"><path class="s" d="M13 7 H35 A7 7 0 0 1 42 14 V29 A7 7 0 0 1 35 36 H23 L13.5 43 V36 H13 A7 7 0 0 1 6 29 V14 A7 7 0 0 1 13 7 Z"/><g data-part="mark"><path d="M24 14.5 V28.5 M17 21.5 H31"/></g></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M13 7 H35 A7 7 0 0 1 42 14 V29 A7 7 0 0 1 35 36 H23 L13.5 43 V36 H13 A7 7 0 0 1 6 29 V14 A7 7 0 0 1 13 7 Z"/><g data-part="mark"><path class="ko i" d="M24 14.5 V28.5"/><path class="ko i" d="M17 21.5 H31"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M13 7 H35 A7 7 0 0 1 42 14 V29 A7 7 0 0 1 35 36 H23 L13.5 43 V36 H13 A7 7 0 0 1 6 29 V14 A7 7 0 0 1 13 7 Z" fill="#8B6CFF" stroke="#8B6CFF"/><g data-part="mark"><path d="M24 14.5 V28.5" fill="none" stroke="#fff"/><path d="M17 21.5 H31" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {bubble: null, mark: "bubble"},
  motion: [{verb: "pop", part: "bubble", scale: 1.08, origin: "20% 100%", sfx: "pop"}, {part: "mark", delay: 150, verb: "spin", pivot: [24, 21.5], turns: 1, duration: 520, sfx: "add"}],
};
