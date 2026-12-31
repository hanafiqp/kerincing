// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "message-question-simple",
  label: "Message question simple",
  group: "Messages",
  story: "Bubble pops, question tilts",
  color: "#8B6CFF",
  body: "ui",
  size: 1,
  simple: "message-question",
  line: `<g data-part="bubble"><path class="s" d="M13 7h22a7 7 0 0 1 7 7v15a7 7 0 0 1-7 7H23l-9.5 7v-7H13a7 7 0 0 1-7-7V14a7 7 0 0 1 7-7Z"/><g data-part="mark"><circle class="pt" cx="24" cy="29.7" r="2.4"/><path d="M19.5 17.5a4.7 4.7 0 0 1 9.2 1.2c0 3-4.7 3.3-4.7 6"/></g></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M13 7h22a7 7 0 0 1 7 7v15a7 7 0 0 1-7 7H23l-9.5 7v-7H13a7 7 0 0 1-7-7V14a7 7 0 0 1 7-7Z"/><g data-part="mark"><circle class="ko pt" cx="24" cy="29.7" r="2.4"/><path class="ko i" d="M19.5 17.5a4.7 4.7 0 0 1 9.2 1.2c0 3-4.7 3.3-4.7 6"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M13 7h22a7 7 0 0 1 7 7v15a7 7 0 0 1-7 7H23l-9.5 7v-7H13a7 7 0 0 1-7-7V14a7 7 0 0 1 7-7Z" fill="#8B6CFF" stroke="#8B6CFF"/><g data-part="mark"><circle cx="24" cy="29.7" r="2.4" fill="#fff"/><path d="M19.5 17.5a4.7 4.7 0 0 1 9.2 1.2c0 3-4.7 3.3-4.7 6" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {bubble: null, mark: "bubble"},
  motion: [{verb: "pop", part: "bubble", scale: 1.1, origin: "20% 100%", sfx: "pop"}, {verb: "ring", part: "mark", pivot: [24, 27.376], amp: 18, cycles: 2, tone: "none", sfx: "query", delay: 150}],
};
