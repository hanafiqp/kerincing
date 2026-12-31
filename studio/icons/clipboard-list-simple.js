// Written by tools/plain/run.mjs from the drawing in tools/plain/sets. Change it there.
export default {
  name: "clipboard-list-simple",
  label: "Clipboard list simple",
  group: "Desk & paper",
  story: "Point by point",
  color: "#16B8C4",
  accent: "#FF8A3D",
  body: "paper",
  size: 0.4,
  simple: "clipboard-list",
  line: `<g data-part="all"><path class="s" d="M17 9 H14 A5 5 0 0 0 9 14 V37 A5 5 0 0 0 14 42 H34 A5 5 0 0 0 39 37 V14 A5 5 0 0 0 34 9 H31"/><path class="s" d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z"/><circle class="pt" cx="16.7" cy="24" r="2.4"/><circle class="pt" cx="16.7" cy="33" r="2.4"/><path d="M24 24 H31.5 M24 33 H31.5"/></g>`,
  glyph: `<g data-part="all"><path class="b" d="M17 9 H14 A5 5 0 0 0 9 14 V37 A5 5 0 0 0 14 42 H34 A5 5 0 0 0 39 37 V14 A5 5 0 0 0 34 9 H31"/><path class="gap b" d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z"/><path class="b" d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z"/><circle class="ko pt" cx="16.7" cy="24" r="2.4"/><circle class="ko pt" cx="16.7" cy="33" r="2.4"/><path class="ko i" d="M24 24 H31.5"/><path class="ko i" d="M24 33 H31.5"/></g>`,
  svg: `<svg viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg"><g stroke-width="3.8" stroke-linecap="round" stroke-linejoin="round"><g data-part="all"><path d="M17 9 H14 A5 5 0 0 0 9 14 V37 A5 5 0 0 0 14 42 H34 A5 5 0 0 0 39 37 V14 A5 5 0 0 0 34 9 H31" fill="#16B8C4" stroke="#16B8C4"/><path d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z" fill="#fff" stroke="#fff" stroke-width="8.8"/><path d="M20 5 H28 A3 3 0 0 1 31 8 V10.5 A3 3 0 0 1 28 13.5 H20 A3 3 0 0 1 17 10.5 V8 A3 3 0 0 1 20 5 Z" fill="#16B8C4" stroke="#16B8C4"/><circle cx="16.7" cy="24" r="2.4" fill="#fff"/><circle cx="16.7" cy="33" r="2.4" fill="#fff"/><path d="M24 24 H31.5" fill="none" stroke="#fff"/><path d="M24 33 H31.5" fill="none" stroke="#fff"/></g></g></svg>`,
  parts: {all: null},
  motion: [{verb: "press", part: "all", depth: 2, sfx: "rows"}],
};
