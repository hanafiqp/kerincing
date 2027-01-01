// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "piggy-bank-off-simple",
  label: "Piggy bank off simple",
  group: "Money states",
  story: "Pig jingles, line strikes it out",
  color: "#FF7EB6",
  accent: "#FFC83D",
  body: "ceramic",
  size: 0.6,
  simple: "piggy-bank-off",
  line: `<g data-part="base"><path class="s" d="M21.89 12.59 L24.27 12.5 L25.31 12.54 L26.57 12.65 L28.71 13.02 L30.7 13.6 L37 9.5 L37 18 L38.22 19.29 L39.23 20.66 L39.7 21.5 L40.01 22.14 L40.5 23.5 L43 23.5 L43 32.5 L41.59 32.5"/><path class="s" d="M32.75 42 L29 42 L29 39.3 L27.39 39.54 L25.5 39.67 L23.1 39.7 L21.5 39.6 L21.5 42 L15 42 L15 37.5 L13.46 36.58 L12.26 35.7 L11.19 34.74 L10.24 33.7 L9.42 32.59 L8.75 31.41 L8.21 30.15 L7.82 28.83 L7.58 27.45 L7.5 26.25 L7.55 24.88 L7.72 23.59 L8.02 22.36 L8.44 21.18 L8.98 20.06 L9.75 18.83"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="base"><path class="b" d="M7.5 26c0-8 7-13.5 16.5-13.5 2.5 0 4.7.4 6.7 1.1L37 9.5V18c1.7 1.6 2.9 3.4 3.5 5.5H43v9h-3.3a14 14 0 0 1-4.2 4.5v5h-6.5v-2.7c-1.6.3-3.2.4-5 .4-.8 0-1.7 0-2.5-.1V42H15v-4.5C10.3 35 7.5 31 7.5 26Z"/><circle class="ko pt" cx="31.5" cy="23" r="2.4"/><path class="ko i" d="M19 20.5h6"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="base"><path d="M7.5 26c0-8 7-13.5 16.5-13.5 2.5 0 4.7.4 6.7 1.1L37 9.5V18c1.7 1.6 2.9 3.4 3.5 5.5H43v9h-3.3a14 14 0 0 1-4.2 4.5v5h-6.5v-2.7c-1.6.3-3.2.4-5 .4-.8 0-1.7 0-2.5-.1V42H15v-4.5C10.3 35 7.5 31 7.5 26Z" fill="#FF7EB6" stroke="#FF7EB6"/><circle cx="31.5" cy="23" r="2.4" fill="#fff"/><path d="M19 20.5h6" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FFC83D"/></g></g></svg>`,
  parts: {base: null, mark: null},
  motion: [{verb: "slide", by: [0, -2], hold: 50, sfx: "jingle", part: "base"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
