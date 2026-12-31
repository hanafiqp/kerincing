// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "share-simple",
  label: "Share simple",
  group: "Interface",
  story: "Pops",
  color: "#3CCB6C",
  simple: "share",
  line: `<g data-part="dotB"><path class="s" d="M40.5 11 A5.5 5.5 0 0 1 35 16.5 A5.5 5.5 0 0 1 29.5 11 A5.5 5.5 0 0 1 35 5.5 A5.5 5.5 0 0 1 40.5 11 Z"/></g><g data-part="dotA"><path class="s" d="M17.5 24 A5.5 5.5 0 0 1 12 29.5 A5.5 5.5 0 0 1 6.5 24 A5.5 5.5 0 0 1 12 18.5 A5.5 5.5 0 0 1 17.5 24 Z"/></g><g data-part="dotC"><path class="s" d="M40.5 37 A5.5 5.5 0 0 1 35 42.5 A5.5 5.5 0 0 1 29.5 37 A5.5 5.5 0 0 1 35 31.5 A5.5 5.5 0 0 1 40.5 37 Z"/></g><path d="M16.8 21.3 30.2 13.7 M16.8 26.7 30.2 34.3"/>`,
  glyph: `<g data-part="dotB"><path class="b" d="M40.5 11 A5.5 5.5 0 0 1 35 16.5 A5.5 5.5 0 0 1 29.5 11 A5.5 5.5 0 0 1 35 5.5 A5.5 5.5 0 0 1 40.5 11 Z"/></g><g data-part="dotA"><path class="b" d="M17.5 24 A5.5 5.5 0 0 1 12 29.5 A5.5 5.5 0 0 1 6.5 24 A5.5 5.5 0 0 1 12 18.5 A5.5 5.5 0 0 1 17.5 24 Z"/></g><g data-part="dotC"><path class="b" d="M40.5 37 A5.5 5.5 0 0 1 35 42.5 A5.5 5.5 0 0 1 29.5 37 A5.5 5.5 0 0 1 35 31.5 A5.5 5.5 0 0 1 40.5 37 Z"/></g><path class="i" d="M16.8 21.3 30.2 13.7"/><path class="i" d="M16.8 26.7 30.2 34.3"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="dotB"><path d="M40.5 11 A5.5 5.5 0 0 1 35 16.5 A5.5 5.5 0 0 1 29.5 11 A5.5 5.5 0 0 1 35 5.5 A5.5 5.5 0 0 1 40.5 11 Z" fill="#3CCB6C" stroke="#3CCB6C"/></g><g data-part="dotA"><path d="M17.5 24 A5.5 5.5 0 0 1 12 29.5 A5.5 5.5 0 0 1 6.5 24 A5.5 5.5 0 0 1 12 18.5 A5.5 5.5 0 0 1 17.5 24 Z" fill="#3CCB6C" stroke="#3CCB6C"/></g><g data-part="dotC"><path d="M40.5 37 A5.5 5.5 0 0 1 35 42.5 A5.5 5.5 0 0 1 29.5 37 A5.5 5.5 0 0 1 35 31.5 A5.5 5.5 0 0 1 40.5 37 Z" fill="#3CCB6C" stroke="#3CCB6C"/></g><path d="M16.8 21.3 30.2 13.7" fill="none" stroke="#3CCB6C"/><path d="M16.8 26.7 30.2 34.3" fill="none" stroke="#3CCB6C"/></g></svg>`,
  parts: {dotB: null, dotA: null, dotC: null},
  motion: [{verb: "pop", part: "dotA", scale: 1.25, tone: "none", sfx: "spread"}, {verb: "pop", part: "dotB", scale: 1.25, delay: 200, tone: "none", sfx: "none"}, {verb: "pop", part: "dotC", scale: 1.25, delay: 280, tone: "none", sfx: "none"}],
};
