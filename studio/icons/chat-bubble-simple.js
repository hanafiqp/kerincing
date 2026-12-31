// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "chat-bubble-simple",
  label: "Chat simple",
  group: "Interface",
  story: "Pops, then slides out and back",
  color: "#3D8BFF",
  simple: "chat-bubble",
  line: `<g data-part="bubble"><path class="s" d="M13 7h22a7 7 0 0 1 7 7v15a7 7 0 0 1-7 7H23l-9.5 7v-7H13a7 7 0 0 1-7-7V14a7 7 0 0 1 7-7Z"/><g data-part="d1"><circle class="pt" cx="16" cy="21.5" r="2.4"/></g><g data-part="d2"><circle class="pt" cx="24" cy="21.5" r="2.4"/></g><g data-part="d3"><circle class="pt" cx="32" cy="21.5" r="2.4"/></g></g>`,
  glyph: `<g data-part="bubble"><path class="b" d="M13 7h22a7 7 0 0 1 7 7v15a7 7 0 0 1-7 7H23l-9.5 7v-7H13a7 7 0 0 1-7-7V14a7 7 0 0 1 7-7Z"/><g data-part="d1"><circle class="ko pt" cx="16" cy="21.5" r="2.4"/></g><g data-part="d2"><circle class="ko pt" cx="24" cy="21.5" r="2.4"/></g><g data-part="d3"><circle class="ko pt" cx="32" cy="21.5" r="2.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="bubble"><path d="M13 7h22a7 7 0 0 1 7 7v15a7 7 0 0 1-7 7H23l-9.5 7v-7H13a7 7 0 0 1-7-7V14a7 7 0 0 1 7-7Z" fill="#3D8BFF" stroke="#3D8BFF"/><g data-part="d1"><circle cx="16" cy="21.5" r="2.4" fill="#fff"/></g><g data-part="d2"><circle cx="24" cy="21.5" r="2.4" fill="#fff"/></g><g data-part="d3"><circle cx="32" cy="21.5" r="2.4" fill="#fff"/></g></g></g></svg>`,
  parts: {bubble: null, d1: "bubble", d2: "bubble", d3: "bubble"},
  motion: [{verb: "pop", part: "bubble", scale: 1.08, origin: "20% 100%"}, {verb: "slide", part: "d1", by: [0, -4], hold: 20, delay: 170, sfx: "none"}, {verb: "slide", part: "d2", by: [0, -4], hold: 20, delay: 280, sfx: "none"}, {verb: "slide", part: "d3", by: [0, -4], hold: 20, delay: 390, sfx: "none"}],
};
