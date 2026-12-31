// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "list-circle-simple",
  label: "List circle simple",
  group: "Signs on a circle",
  story: "Button swells, lines slide",
  color: "#16B8C4",
  body: "ui",
  size: 1,
  simple: "list-circle",
  line: `<g data-part="face1"><path class="s" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path d="M21.58 18.42 L31.25 18.42 M21.58 24 L31.25 24 M21.58 29.58 L31.25 29.58"/><circle class="pt" cx="17.12" cy="18.42" r="2.4"/><circle class="pt" cx="17.12" cy="24" r="2.4"/><circle class="pt" cx="17.12" cy="29.58" r="2.4"/></g></g>`,
  glyph: `<g data-part="face1"><path class="b" d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z"/><g data-part="mark"><path class="ko i" d="M21.58 18.42 L31.25 18.42"/><path class="ko i" d="M21.58 24 L31.25 24"/><path class="ko i" d="M21.58 29.58 L31.25 29.58"/><circle class="ko pt" cx="17.12" cy="18.42" r="2.4"/><circle class="ko pt" cx="17.12" cy="24" r="2.4"/><circle class="ko pt" cx="17.12" cy="29.58" r="2.4"/></g></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="face1"><path d="M43.4 24 A19.4 19.4 0 0 1 24 43.4 A19.4 19.4 0 0 1 4.6 24 A19.4 19.4 0 0 1 24 4.6 A19.4 19.4 0 0 1 43.4 24 Z" fill="#16B8C4" stroke="#16B8C4"/><g data-part="mark"><path d="M21.58 18.42 L31.25 18.42" fill="none" stroke="#fff"/><path d="M21.58 24 L31.25 24" fill="none" stroke="#fff"/><path d="M21.58 29.58 L31.25 29.58" fill="none" stroke="#fff"/><circle cx="17.12" cy="18.42" r="2.4" fill="#fff"/><circle cx="17.12" cy="24" r="2.4" fill="#fff"/><circle cx="17.12" cy="29.58" r="2.4" fill="#fff"/></g></g></g></svg>`,
  parts: {face1: null, mark: "face1"},
  motion: [{verb: "pop", part: "face1", scale: 1.06, tone: "none", sfx: "none"}, {part: "mark", verb: "slide", by: [4, 0], hold: 70, sfx: "rows", delay: 150}],
};
