// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "piggy-bank-simple",
  label: "Piggy bank simple",
  group: "Payments",
  story: "Slides out and back",
  color: "#FF7EB6",
  body: "ceramic",
  size: 1,
  simple: "piggy-bank",
  line: `<g data-part="pig"><path class="s" d="M7.5 26c0-8 7-13.5 16.5-13.5 2.5 0 4.7.4 6.7 1.1L37 9.5V18c1.7 1.6 2.9 3.4 3.5 5.5H43v9h-3.3a14 14 0 0 1-4.2 4.5v5h-6.5v-2.7c-1.6.3-3.2.4-5 .4-.8 0-1.7 0-2.5-.1V42H15v-4.5C10.3 35 7.5 31 7.5 26Z"/><circle class="pt" cx="31.5" cy="23" r="2.4"/><path d="M19 20.5h6"/></g>`,
  glyph: `<g data-part="pig"><path class="b" d="M7.5 26c0-8 7-13.5 16.5-13.5 2.5 0 4.7.4 6.7 1.1L37 9.5V18c1.7 1.6 2.9 3.4 3.5 5.5H43v9h-3.3a14 14 0 0 1-4.2 4.5v5h-6.5v-2.7c-1.6.3-3.2.4-5 .4-.8 0-1.7 0-2.5-.1V42H15v-4.5C10.3 35 7.5 31 7.5 26Z"/><circle class="ko pt" cx="31.5" cy="23" r="2.4"/><path class="ko i" d="M19 20.5h6"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pig"><path d="M7.5 26c0-8 7-13.5 16.5-13.5 2.5 0 4.7.4 6.7 1.1L37 9.5V18c1.7 1.6 2.9 3.4 3.5 5.5H43v9h-3.3a14 14 0 0 1-4.2 4.5v5h-6.5v-2.7c-1.6.3-3.2.4-5 .4-.8 0-1.7 0-2.5-.1V42H15v-4.5C10.3 35 7.5 31 7.5 26Z" fill="#FF7EB6" stroke="#FF7EB6"/><circle cx="31.5" cy="23" r="2.4" fill="#fff"/><path d="M19 20.5h6" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {pig: null},
  motion: [{verb: "slide", part: "pig", by: [0, -4], hold: 40, sfx: "coin"}],
};
