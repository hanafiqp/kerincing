// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "question-mark-simple",
  label: "Question mark simple",
  group: "Basics",
  story: "Tilts and wonders",
  color: "#9B6BFF",
  body: "ui",
  size: 0.8,
  simple: "question-mark",
  line: `<g data-part="sign"><path class="liq" d="M15 15.5 C15 10.2 19 7 24 7 C29.2 7 33 10.3 33 15 C33 21.4 24 21.8 24 30"/></g><g data-part="dot"><circle class="pt" cx="24" cy="39" r="2.8"/></g>`,
  glyph: `<g data-part="sign"><path class="i o" d="M15 15.5 C15 10.2 19 7 24 7 C29.2 7 33 10.3 33 15 C33 21.4 24 21.8 24 30"/></g><g data-part="dot"><circle class="pt" cx="24" cy="39" r="2.8"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="sign"><path d="M15 15.5 C15 10.2 19 7 24 7 C29.2 7 33 10.3 33 15 C33 21.4 24 21.8 24 30" fill="none" stroke="#9B6BFF" stroke-width="4.8"/></g><g data-part="dot"><circle cx="24" cy="39" r="2.8" fill="#9B6BFF"/></g></g></svg>`,
  parts: {sign: null, dot: null},
  motion: [{verb: "ring", part: "sign", pivot: [24, 34], amp: 13, cycles: 2, tone: "none", sfx: "query"}, {verb: "pop", part: "dot", scale: 1.2, delay: 160, sfx: "none"}],
};
