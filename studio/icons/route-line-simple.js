// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "route-line-simple",
  label: "Route simple",
  group: "Maps & places",
  story: "Pops",
  color: "#F25C9A",
  accent: "#3BB4F2",
  simple: "route-line",
  line: `<g data-part="stop2"><path class="s" d="M42 11 A5 5 0 0 1 37 16 A5 5 0 0 1 32 11 A5 5 0 0 1 37 6 A5 5 0 0 1 42 11 Z"/></g><g data-part="stop1"><path class="s" d="M16 37 A5 5 0 0 1 11 42 A5 5 0 0 1 6 37 A5 5 0 0 1 11 32 A5 5 0 0 1 16 37 Z"/></g><path d="M16 37h15a6.5 6.5 0 0 0 0-13H17a6.5 6.5 0 0 1 0-13h15"/>`,
  glyph: `<g data-part="stop2"><path class="b" d="M42 11 A5 5 0 0 1 37 16 A5 5 0 0 1 32 11 A5 5 0 0 1 37 6 A5 5 0 0 1 42 11 Z"/></g><g data-part="stop1"><path class="b" d="M16 37 A5 5 0 0 1 11 42 A5 5 0 0 1 6 37 A5 5 0 0 1 11 32 A5 5 0 0 1 16 37 Z"/></g><path class="i" d="M16 37h15a6.5 6.5 0 0 0 0-13H17a6.5 6.5 0 0 1 0-13h15"/>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="stop2"><path d="M42 11 A5 5 0 0 1 37 16 A5 5 0 0 1 32 11 A5 5 0 0 1 37 6 A5 5 0 0 1 42 11 Z" fill="#F25C9A" stroke="#F25C9A"/></g><g data-part="stop1"><path d="M16 37 A5 5 0 0 1 11 42 A5 5 0 0 1 6 37 A5 5 0 0 1 11 32 A5 5 0 0 1 16 37 Z" fill="#F25C9A" stroke="#F25C9A"/></g><path d="M16 37h15a6.5 6.5 0 0 0 0-13H17a6.5 6.5 0 0 1 0-13h15" fill="none" stroke="#F25C9A"/></g></svg>`,
  parts: {stop2: null, stop1: null},
  motion: [{verb: "pop", part: "stop1", scale: 1.3, tone: "none", sfx: "step"}, {verb: "pop", part: "stop2", scale: 1.3, delay: 340, tone: "none", sfx: "success"}],
};
