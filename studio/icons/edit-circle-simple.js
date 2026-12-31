// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "edit-circle-simple",
  label: "Edit circle simple",
  group: "Basic circles",
  story: "Button swells, pencil scribbles",
  color: "#FF8F4A",
  body: "ui",
  size: 1,
  simple: "edit-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="s ac" d="M14.77 33.23 L15.33 26.4 L27.69 14.03 Q29.72 12 31.75 14.03 L33.97 16.25 Q36 18.28 33.97 20.31 L21.6 32.67 Z"/><path d="M15.33 26.4 L21.6 32.67"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M14.77 33.23 L15.33 26.4 L27.69 14.03 Q29.72 12 31.75 14.03 L33.97 16.25 Q36 18.28 33.97 20.31 L21.6 32.67 Z"/><path class="ko i" d="M15.33 26.4 L21.6 32.67"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#FF8F4A" stroke="#FF8F4A"/><g data-part="mark"><path d="M14.77 33.23 L15.33 26.4 L27.69 14.03 Q29.72 12 31.75 14.03 L33.97 16.25 Q36 18.28 33.97 20.31 L21.6 32.67 Z" fill="none" stroke="#fff"/><path d="M15.33 26.4 L21.6 32.67" fill="none" stroke="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {verb: "ring", part: "mark", pivot: [31.83, 16.17], style: "rattle", amp: 10, cycles: 4, tone: "none", sfx: "write", delay: 150}],
};
