// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "banknote-simple",
  label: "Banknote simple",
  group: "Payments",
  story: "Note flutters, held by one edge",
  color: "#4CC38A",
  simple: "banknote",
  line: `<g data-part="note"><path class="s" d="M9 11 H39 A5 5 0 0 1 44 16 V32 A5 5 0 0 1 39 37 H9 A5 5 0 0 1 4 32 V16 A5 5 0 0 1 9 11 Z"/><path class="s lt" d="M29.6 24 A5.6 5.6 0 0 1 24 29.6 A5.6 5.6 0 0 1 18.4 24 A5.6 5.6 0 0 1 24 18.4 A5.6 5.6 0 0 1 29.6 24 Z"/><circle class="pt" cx="12.2" cy="24" r="2.4"/><circle class="pt" cx="35.8" cy="24" r="2.4"/></g>`,
  glyph: `<g data-part="note"><path class="b" d="M9 11 H39 A5 5 0 0 1 44 16 V32 A5 5 0 0 1 39 37 H9 A5 5 0 0 1 4 32 V16 A5 5 0 0 1 9 11 Z"/><path class="ko i" d="M29.6 24 A5.6 5.6 0 0 1 24 29.6 A5.6 5.6 0 0 1 18.4 24 A5.6 5.6 0 0 1 24 18.4 A5.6 5.6 0 0 1 29.6 24 Z"/><circle class="ko pt" cx="12.2" cy="24" r="2.4"/><circle class="ko pt" cx="35.8" cy="24" r="2.4"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="note"><path d="M9 11 H39 A5 5 0 0 1 44 16 V32 A5 5 0 0 1 39 37 H9 A5 5 0 0 1 4 32 V16 A5 5 0 0 1 9 11 Z" fill="#4CC38A" stroke="#4CC38A"/><path d="M29.6 24 A5.6 5.6 0 0 1 24 29.6 A5.6 5.6 0 0 1 18.4 24 A5.6 5.6 0 0 1 24 18.4 A5.6 5.6 0 0 1 29.6 24 Z" fill="none" stroke="#fff"/><circle cx="12.2" cy="24" r="2.4" fill="#fff"/><circle cx="35.8" cy="24" r="2.4" fill="#fff"/></g></g></svg>`,
  parts: {note: null},
  motion: [{verb: "ring", part: "note", pivot: [5, 24], style: "swing", amp: 7, cycles: 3, tone: "none", sfx: "rustle"}],
};
