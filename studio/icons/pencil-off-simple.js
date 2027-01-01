// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "pencil-off-simple",
  label: "Pencil off simple",
  group: "Basic tools",
  story: "Pencil scribbles, line strikes it out",
  color: "#FFC234",
  accent: "#FF5263",
  body: "wood",
  size: 0.4,
  simple: "pencil-off",
  line: `<g data-part="pencil"><path class="s" d="M22.15 31.35 L16 37.5 L5 40 L7.5 28.5 L13.13 22.48"/><path class="s" d="M22.17 12.8 L29 5.5 L38.5 15 L31.29 22.21"/><path d="M23 11.5 L32.5 21"/></g><g data-part="mark"><path class="liq" d="M6.5 6.5 L41.5 41.5"/></g>`,
  glyph: `<g data-part="pencil"><path class="b" d="M29 5.5 L38.5 15 L16 37.5 L5 40 L7.5 28.5 Z"/><path class="ko i" d="M23 11.5 L32.5 21"/></g><path class="gap i" d="M6.5 6.5 L41.5 41.5"/><g data-part="mark"><path class="i" d="M6.5 6.5 L41.5 41.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="pencil"><path d="M29 5.5 L38.5 15 L16 37.5 L5 40 L7.5 28.5 Z" fill="#FFC234" stroke="#FFC234"/><path d="M23 11.5 L32.5 21" fill="none" stroke="#fff"/></g><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#fff" stroke-width="8.8"/><g data-part="mark"><path d="M6.5 6.5 L41.5 41.5" fill="none" stroke="#FF5263"/></g></g></svg>`,
  parts: {pencil: null, mark: null},
  motion: [{verb: "slide", by: [4, 0], hold: 50, sfx: "touch", part: "pencil"}, {verb: "pop", part: "mark", scale: 1.1, origin: "0% 0%", sfx: "off", delay: 150}],
};
