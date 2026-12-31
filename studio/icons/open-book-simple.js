// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "open-book-simple",
  label: "Open book simple",
  group: "School & office",
  story: "Folds and springs back",
  color: "#4A90FF",
  accent: "#FF8A3D",
  body: "paper",
  size: 0.5,
  simple: "open-book",
  line: `<g data-part="pages"><path class="s" d="M24 14c4-4 10-5.5 18-5.5v27c-8 0-14 1.5-18 5.5"/></g><path class="s" d="M24 14c-4-4-10-5.5-18-5.5v27c8 0 14 1.5 18 5.5V14"/>`,
  glyph: `<g data-part="pages"><path class="b" d="M24 14c4-4 10-5.5 18-5.5v27c-8 0-14 1.5-18 5.5"/></g><path class="gap b" d="M24 14c-4-4-10-5.5-18-5.5v27c8 0 14 1.5 18 5.5V14"/><path class="b" d="M24 14c-4-4-10-5.5-18-5.5v27c8 0 14 1.5 18 5.5V14"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pages"><path d="M24 14c4-4 10-5.5 18-5.5v27c-8 0-14 1.5-18 5.5" fill="#4A90FF" stroke="#4A90FF"/></g><path d="M24 14c-4-4-10-5.5-18-5.5v27c8 0 14 1.5 18 5.5V14" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M24 14c-4-4-10-5.5-18-5.5v27c8 0 14 1.5 18 5.5V14" fill="#4A90FF" stroke="#4A90FF"/></g></svg>`,
  parts: {pages: null},
  motion: [{verb: "open", part: "pages", hinge: [24, 24], mode: "fold", axis: "x", fold: 0.6, hold: 80, sfx: "rustle"}],
};
